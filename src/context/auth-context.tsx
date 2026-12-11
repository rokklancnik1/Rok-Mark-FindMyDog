import * as Crypto from 'expo-crypto';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { loadData, removeData, saveData, storageKeys } from '@/utils/storage';

// Uporabniški računi so (za zdaj) shranjeni samo na tem telefonu.
// Geslo se nikoli ne shrani v berljivi obliki, ampak kot zgoščena vrednost (SHA-256 + sol).
type StoredUser = {
  id: string;
  username: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
};

export type User = {
  id: string;
  username: string;
};

type AuthResult = { ok: true } | { ok: false; error: string };

type Auth = {
  isLoaded: boolean;
  user: User | null;
  register: (username: string, password: string) => Promise<AuthResult>;
  login: (username: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<Auth | null>(null);

function hashPassword(password: string, salt: string): Promise<string> {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${salt}:${password}`);
}

function toPublicUser(user: StoredUser): User {
  return { id: user.id, username: user.username };
}

function sameUsername(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Ob zagonu preverimo, ali je bil uporabnik že prijavljen.
  useEffect(() => {
    async function restoreSession() {
      const [users, sessionUserId] = await Promise.all([
        loadData<StoredUser[]>(storageKeys.users, []),
        loadData<string | null>(storageKeys.session, null),
      ]);
      const sessionUser = users.find((stored) => stored.id === sessionUserId);
      setUser(sessionUser ? toPublicUser(sessionUser) : null);
      setIsLoaded(true);
    }
    restoreSession();
  }, []);

  const register = async (username: string, password: string): Promise<AuthResult> => {
    const users = await loadData<StoredUser[]>(storageKeys.users, []);
    if (users.some((stored) => sameUsername(stored.username, username))) {
      return { ok: false, error: 'Uporabniško ime je že zasedeno. Izberi drugo.' };
    }

    const salt = Crypto.randomUUID();
    const newUser: StoredUser = {
      id: Crypto.randomUUID(),
      username: username.trim(),
      passwordHash: await hashPassword(password, salt),
      salt,
      createdAt: new Date().toISOString(),
    };

    const saved =
      (await saveData(storageKeys.users, [...users, newUser])) &&
      (await saveData(storageKeys.session, newUser.id));
    if (!saved) {
      return { ok: false, error: 'Registracija ni uspela. Poskusi znova.' };
    }

    setUser(toPublicUser(newUser));
    return { ok: true };
  };

  const login = async (username: string, password: string): Promise<AuthResult> => {
    const users = await loadData<StoredUser[]>(storageKeys.users, []);
    const stored = users.find((candidate) => sameUsername(candidate.username, username));
    const passwordMatches =
      stored !== undefined && (await hashPassword(password, stored.salt)) === stored.passwordHash;

    if (!stored || !passwordMatches) {
      return { ok: false, error: 'Napačno uporabniško ime ali geslo.' };
    }

    if (!(await saveData(storageKeys.session, stored.id))) {
      return { ok: false, error: 'Prijava ni uspela. Poskusi znova.' };
    }

    setUser(toPublicUser(stored));
    return { ok: true };
  };

  const logout = async () => {
    await removeData(storageKeys.session);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoaded, user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): Auth {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth mora biti uporabljen znotraj AuthProvider.');
  }
  return context;
}
