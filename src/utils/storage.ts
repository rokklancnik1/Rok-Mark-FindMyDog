import AsyncStorage from '@react-native-async-storage/async-storage';

// Ključi, pod katerimi so podatki shranjeni na napravi.
export const storageKeys = {
  favorites: 'findmydog:favorites',
  profile: 'findmydog:profile',
  searchHistory: 'findmydog:search-history',
};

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
