import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { loadData, saveData, storageKeys } from '@/utils/storage';
import { Profile } from '@/utils/validation';

export type SearchResult = {
  id: string;
  breedId: string;
  matchPercent?: number; // ujemanje najboljše pasme (0–100)
  date: string; // ISO datum
  answers: string[]; // berljivi odgovori, npr. "Stanovanje"
};

type AppData = {
  isLoaded: boolean;
  favorites: string[];
  profile: Profile | null;
  searchHistory: SearchResult[];
  isFavorite: (breedId: string) => boolean;
  toggleFavorite: (breedId: string) => Promise<boolean>;
  saveProfile: (profile: Profile) => Promise<boolean>;
  addSearchResult: (result: Omit<SearchResult, 'id' | 'date'>) => Promise<boolean>;
  clearSearchHistory: () => Promise<boolean>;
};

const AppDataContext = createContext<AppData | null>(null);

/** Hrani podatke aplikacije in jih shranjuje na napravo (AsyncStorage). */
export function AppDataProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [searchHistory, setSearchHistory] = useState<SearchResult[]>([]);

  // Ob zagonu preberemo shranjene podatke.
  useEffect(() => {
    async function load() {
      const [storedFavorites, storedProfile, storedHistory] = await Promise.all([
        loadData<string[]>(storageKeys.favorites, []),
        loadData<Profile | null>(storageKeys.profile, null),
        loadData<SearchResult[]>(storageKeys.searchHistory, []),
      ]);
      setFavorites(storedFavorites);
      setProfile(storedProfile);
      setSearchHistory(storedHistory);
      setIsLoaded(true);
    }
    load();
  }, []);

  const isFavorite = (breedId: string) => favorites.includes(breedId);

  const toggleFavorite = async (breedId: string) => {
    const updated = isFavorite(breedId)
      ? favorites.filter((id) => id !== breedId)
      : [...favorites, breedId];
    const saved = await saveData(storageKeys.favorites, updated);
    if (saved) setFavorites(updated);
    return saved;
  };

  const saveProfile = async (newProfile: Profile) => {
    const cleaned: Profile = {
      name: newProfile.name.trim(),
      age: newProfile.age.trim(),
      city: newProfile.city.trim(),
    };
    const saved = await saveData(storageKeys.profile, cleaned);
    if (saved) setProfile(cleaned);
    return saved;
  };

  const addSearchResult = async (result: Omit<SearchResult, 'id' | 'date'>) => {
    const entry: SearchResult = {
      ...result,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    const updated = [entry, ...searchHistory];
    const saved = await saveData(storageKeys.searchHistory, updated);
    if (saved) setSearchHistory(updated);
    return saved;
  };

  const clearSearchHistory = async () => {
    const saved = await saveData(storageKeys.searchHistory, []);
    if (saved) setSearchHistory([]);
    return saved;
  };

  return (
    <AppDataContext.Provider
      value={{
        isLoaded,
        favorites,
        profile,
        searchHistory,
        isFavorite,
        toggleFavorite,
        saveProfile,
        addSearchResult,
        clearSearchHistory,
      }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData(): AppData {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData mora biti uporabljen znotraj AppDataProvider.');
  }
  return context;
}
