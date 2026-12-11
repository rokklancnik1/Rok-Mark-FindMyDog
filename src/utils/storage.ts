import AsyncStorage from '@react-native-async-storage/async-storage';

// Ključi, pod katerimi so podatki shranjeni na napravi.
export const storageKeys = {
  users: 'findmydog:users',
  session: 'findmydog:session',
};

// Ključi za podatke posameznega uporabnika — vsak ima svoje.
export function userStorageKeys(userId: string) {
  return {
    favorites: `findmydog:user:${userId}:favorites`,
    profile: `findmydog:user:${userId}:profile`,
    searchHistory: `findmydog:user:${userId}:search-history`,
  };
}

/** Prebere in razčleni shranjen JSON. Ob napaki vrne privzeto vrednost. */
export async function loadData<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Shrani vrednost kot JSON. Vrne true, če je shranjevanje uspelo. */
export async function saveData<T>(key: string, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** Izbriše shranjeno vrednost. */
export async function removeData(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // Če brisanje ne uspe, ni kritično (npr. seja ostane do naslednje odjave).
  }
}
