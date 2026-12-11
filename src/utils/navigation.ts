import { router } from 'expo-router';

/** Odpre zaslon s podrobnostmi pasme. */
export function openBreed(breedId: string) {
  router.push({ pathname: '/breed/[id]', params: { id: breedId } });
}
