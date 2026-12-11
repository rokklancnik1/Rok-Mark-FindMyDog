import { Breed, breeds } from '@/data/breeds';
import { Answers } from '@/data/questions';

const energyOrder = { low: 0, medium: 1, high: 2 } as const;

/** Izračuna, kako dobro pasma ustreza odgovorom (višje je bolje). */
export function scoreBreed(breed: Breed, answers: Answers): number {
  let score = 0;

  if (answers.living === 'apartment') {
    score += breed.apartmentFriendly ? 3 : -3;
  }
  if (answers.living === 'garden' && breed.size !== 'small') {
    score += 1;
  }

  if (answers.activity) {
    const wanted = energyOrder[answers.activity as keyof typeof energyOrder];
    const difference = Math.abs(energyOrder[breed.energy] - wanted);
    score += 3 - difference * 2;
  }

  if (answers.size && answers.size !== 'any') {
    score += breed.size === answers.size ? 3 : -1;
  }

  if (answers.experience === 'no') {
    score += breed.beginnerFriendly ? 2 : -3;
  }

  return score;
}

/** Vrne pasmo, ki najbolj ustreza odgovorom iz vprašalnika. */
export function recommendBreed(answers: Answers): Breed {
  return breeds.reduce((best, breed) =>
    scoreBreed(breed, answers) > scoreBreed(best, answers) ? breed : best
  );
}

/** Izračuna napredek v odstotkih (0–100). */
export function calculateProgress(answered: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((answered / total) * 100);
}
