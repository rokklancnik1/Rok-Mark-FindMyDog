import { Breed, breeds } from '@/data/breeds';
import { Answers } from '@/data/questions';

export type BreedMatch = {
  breed: Breed;
  percent: number; // 0–100
};

const levels = { low: 0, small: 0, medium: 1, large: 2, high: 2 } as const;

// Teža posameznega vprašanja (aktivnost je najpomembnejša).
const weights = {
  living: 1,
  activity: 1.5,
  size: 1,
  experience: 1,
};

/** Kako dobro se pasma ujema z enim odgovorom (0 = nič, 1 = popolno). */
function matchForAnswer(breed: Breed, question: keyof Answers, answer: string): number {
  switch (question) {
    case 'living':
      if (answer === 'apartment') return breed.apartmentFriendly ? 1 : 0.2;
      if (answer === 'house') return breed.energy === 'high' && breed.size === 'large' ? 0.7 : 1;
      return breed.size === 'small' ? 0.8 : 1; // hiša z vrtom

    case 'activity': {
      const difference = Math.abs(levels[breed.energy] - levels[answer as keyof typeof levels]);
      return [1, 0.5, 0][difference];
    }

    case 'size': {
      if (answer === 'any') return 1;
      const difference = Math.abs(levels[breed.size] - levels[answer as keyof typeof levels]);
      return [1, 0.5, 0][difference];
    }

    case 'experience':
      if (answer === 'yes') return 1;
      return breed.beginnerFriendly ? 1 : 0.3;
  }
}

/** Izračuna ujemanje pasme z odgovori v odstotkih (0–100). */
export function calculateMatch(breed: Breed, answers: Answers): number {
  let total = 0;
  let maximum = 0;

  for (const [question, answer] of Object.entries(answers)) {
    if (!answer) continue;
    const weight = weights[question as keyof typeof weights];
    total += matchForAnswer(breed, question as keyof Answers, answer) * weight;
    maximum += weight;
  }

  return maximum === 0 ? 0 : Math.round((total / maximum) * 100);
}

/** Vse pasme, razvrščene od najbolj do najmanj primerne. */
export function rankBreeds(answers: Answers): BreedMatch[] {
  return breeds
    .map((breed) => ({ breed, percent: calculateMatch(breed, answers) }))
    .sort((a, b) => b.percent - a.percent);
}

/** Izračuna napredek v odstotkih (0–100). */
export function calculateProgress(answered: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((answered / total) * 100);
}
