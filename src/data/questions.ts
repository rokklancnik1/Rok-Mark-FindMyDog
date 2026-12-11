// Vprašanja za vprašalnik. Vrednosti (value) uporablja funkcija recommendBreed.

export type QuestionId = 'living' | 'activity' | 'size' | 'experience';

export type Question = {
  id: QuestionId;
  title: string;
  options: { value: string; label: string }[];
};

export const questions: Question[] = [
  {
    id: 'living',
    title: 'Kje živiš?',
    options: [
      { value: 'apartment', label: 'Stanovanje' },
      { value: 'house', label: 'Hiša' },
      { value: 'garden', label: 'Hiša z vrtom' },
    ],
  },
  {
    id: 'activity',
    title: 'Kako aktiven si?',
    options: [
      { value: 'low', label: 'Malo aktiven' },
      { value: 'medium', label: 'Zmerno aktiven' },
      { value: 'high', label: 'Zelo aktiven' },
    ],
  },
  {
    id: 'size',
    title: 'Kako velikega psa želiš?',
    options: [
      { value: 'small', label: 'Majhnega' },
      { value: 'medium', label: 'Srednje velikega' },
      { value: 'large', label: 'Velikega' },
      { value: 'any', label: 'Vseeno mi je' },
    ],
  },
  {
    id: 'experience',
    title: 'Ali si že imel psa?',
    options: [
      { value: 'yes', label: 'Da' },
      { value: 'no', label: 'Ne, to bo moj prvi pes' },
    ],
  },
];

export type Answers = Partial<Record<QuestionId, string>>;
