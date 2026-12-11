import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { Answers, QuestionId } from '@/data/questions';
import { loadData, saveData, userStorageKeys } from '@/utils/storage';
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
  // Trenutno izpolnjen vprašalnik (ni shranjen trajno).
  questionnaireAnswers: Answers;
  isResultShown: boolean;
  savedResultId: string | null;
  isFavorite: (breedId: string) => boolean;
  toggleFavorite: (breedId: string) => Promise<boolean>;
  saveProfile: (profile: Profile) => Promise<boolean>;
  addSearchResult: (result: Omit<SearchResult, 'id' | 'date'>) => Promise<boolean>;
  clearSearchHistory: () => Promise<boolean>;
  answerQuestion: (id: QuestionId, value: string) => void;
  showResult: () => void;
  resetQuestionnaire: () => void;
};

const AppDataContext = createContext<AppData | null>(null);

type AppDataProviderProps = {
  /** Prijavljen uporabnik. Vsak uporabnik ima svoje podatke. */
  userId: string | null;
  children: ReactNode;
};

/** Hrani podatke prijavljenega uporabnika in jih shranjuje na napravo (AsyncStorage). */
export function AppDataProvider({ userId, children }: AppDataProviderProps) {
  const [isLoaded, setIsLoaded] = useState(userId === null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [searchHistory, setSearchHistory] = useState<SearchResult[]>([]);
  const [questionnaireAnswers, setQuestionnaireAnswers] = useState<Answers>({});
  const [isResultShown, setIsResultShown] = useState(false);
  const [savedResultId, setSavedResultId] = useState<string | null>(null);

  const keys = userId ? userStorageKeys(userId) : null;

  // Ob prijavi preberemo shranjene podatke tega uporabnika.
  useEffect(() => {
    if (!userId) return;
    const userKeys = userStorageKeys(userId);
    async function load() {
      const [storedFavorites, storedProfile, storedHistory] = await Promise.all([
        loadData<string[]>(userKeys.favorites, []),
        loadData<Profile | null>(userKeys.profile, null),
        loadData<SearchResult[]>(userKeys.searchHistory, []),
      ]);
      setFavorites(storedFavorites);
      setProfile(storedProfile);
      setSearchHistory(storedHistory);
      setIsLoaded(true);
    }
    load();
  }, [userId]);

  const isFavorite = (breedId: string) => favorites.includes(breedId);

  const toggleFavorite = async (breedId: string) => {
    if (!keys) return false;
    const updated = isFavorite(breedId)
      ? favorites.filter((id) => id !== breedId)
      : [...favorites, breedId];
    const saved = await saveData(keys.favorites, updated);
    if (saved) setFavorites(updated);
    return saved;
  };

  const saveProfile = async (newProfile: Profile) => {
    if (!keys) return false;
    const cleaned: Profile = {
      name: newProfile.name.trim(),
      age: newProfile.age.trim(),
      city: newProfile.city.trim(),
    };
    const saved = await saveData(keys.profile, cleaned);
    if (saved) setProfile(cleaned);
    return saved;
  };

  const addSearchResult = async (result: Omit<SearchResult, 'id' | 'date'>) => {
    if (!keys) return false;
    const entry: SearchResult = {
      ...result,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    const updated = [entry, ...searchHistory];
    const saved = await saveData(keys.searchHistory, updated);
    if (saved) {
      setSearchHistory(updated);
      setSavedResultId(entry.id);
    }
    return saved;
  };

  const resetQuestionnaire = () => {
    setQuestionnaireAnswers({});
    setIsResultShown(false);
    setSavedResultId(null);
  };

  const clearSearchHistory = async () => {
    if (!keys) return false;
    const saved = await saveData(keys.searchHistory, []);
    if (saved) {
      setSearchHistory([]);
      // Ko je zgodovina izbrisana, počistimo tudi izpolnjen vprašalnik.
      resetQuestionnaire();
    }
    return saved;
  };

  const answerQuestion = (id: QuestionId, value: string) => {
    setQuestionnaireAnswers((previous) => ({ ...previous, [id]: value }));
    // Ob spremembi odgovora prejšnji rezultat ni več veljaven.
    setIsResultShown(false);
    setSavedResultId(null);
  };

  const showResult = () => setIsResultShown(true);

  return (
    <AppDataContext.Provider
      value={{
        isLoaded,
        favorites,
        profile,
        searchHistory,
        questionnaireAnswers,
        isResultShown,
        savedResultId,
        isFavorite,
        toggleFavorite,
        saveProfile,
        addSearchResult,
        clearSearchHistory,
        answerQuestion,
        showResult,
        resetQuestionnaire,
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
