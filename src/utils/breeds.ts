// Podatki o pasmah in pomožne funkcije za priporočanje pasme

export type Breed = {
  name: string;
  description: string;
  emoji: string;
};

export const breeds: Breed[] = [
  {
    name: 'Zlati prinašalec',
    description: 'Prijazen, družaben in igriv pes.',
    emoji: '🐕',
  },
  {
    name: 'Labradorec',
    description: 'Učljiv, energičen in zvest pes.',
    emoji: '🐶',
  },
  {
    name: 'Nemški ovčar',
    description: 'Pameten, zaščitniški in aktiven pes.',
    emoji: '🐕‍🦺',
  },
  {
    name: 'Francoski buldog',
    description: 'Družaben, igriv in prilagodljiv pes.',
    emoji: '🐩',
  },
];

export type Answers = Record<string, string>;

/** Vrne pasmo, ki najbolj ustreza odgovorom iz vprašalnika. */
export function recommendBreed(answers: Answers): Breed {
  const find = (name: string) => breeds.find((breed) => breed.name === name) ?? breeds[0];

  if (
    answers.size === 'Majhnega' ||
    (answers.living === 'Stanovanje' && answers.activity === 'Malo aktiven')
  ) {
    return find('Francoski buldog');
  }

  if (answers.activity === 'Zelo aktiven' && answers.experience === 'Da') {
    return find('Nemški ovčar');
  }

  if (answers.activity === 'Zelo aktiven') {
    return find('Labradorec');
  }

  return find('Zlati prinašalec');
}

/** Izračuna napredek v odstotkih (0–100). */
export function calculateProgress(answered: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((answered / total) * 100);
}
