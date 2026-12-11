// Fotografije pasem z Wikimedia Commons (proste licence).
// Datoteko breed-images.json ustvari skripta scripts/fetch-breed-images.js.
import images from './breed-images.json';

export type BreedImage = {
  uri: string;
  author: string;
  license: string;
  source: string;
};

const breedImages: Record<string, BreedImage> = images;

export function getBreedImage(breedId: string): BreedImage | undefined {
  return breedImages[breedId];
}
