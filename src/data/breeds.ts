// Testni podatki o pasmah. Ko bo na voljo strežnik, se bodo podatki
// pridobivali od tam, ta datoteka pa bo odstranjena.

export type BreedSize = 'small' | 'medium' | 'large';
export type EnergyLevel = 'low' | 'medium' | 'high';

export type Breed = {
  id: string;
  name: string;
  emoji: string;
  shortDescription: string;
  description: string;
  size: BreedSize;
  energy: EnergyLevel;
  apartmentFriendly: boolean;
  beginnerFriendly: boolean;
  lifespan: string;
  weight: string;
};

export const breeds: Breed[] = [
  {
    id: 'zlati-prinasalec',
    name: 'Zlati prinašalec',
    emoji: '🐕',
    shortDescription: 'Prijazen, družaben in igriv pes.',
    description:
      'Zlati prinašalec je potrpežljiv in zelo prijazen do otrok. Rad se uči, zato je primeren tudi za lastnike brez izkušenj. Potrebuje veliko gibanja in družbe.',
    size: 'large',
    energy: 'medium',
    apartmentFriendly: false,
    beginnerFriendly: true,
    lifespan: '10–12 let',
    weight: '25–34 kg',
  },
  {
    id: 'labradorec',
    name: 'Labradorec',
    emoji: '🐶',
    shortDescription: 'Učljiv, energičen in zvest pes.',
    description:
      'Labradorec je eden najbolj priljubljenih družinskih psov. Je zelo energičen, rad plava in se igra, zato potrebuje aktivnega lastnika.',
    size: 'large',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: true,
    lifespan: '10–12 let',
    weight: '25–36 kg',
  },
  {
    id: 'nemski-ovcar',
    name: 'Nemški ovčar',
    emoji: '🐕‍🦺',
    shortDescription: 'Pameten, zaščitniški in aktiven pes.',
    description:
      'Nemški ovčar je zelo inteligenten in zvest. Potrebuje dosledno vzgojo, veliko gibanja in miselnih izzivov, zato je bolj primeren za izkušene lastnike.',
    size: 'large',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '9–13 let',
    weight: '22–40 kg',
  },
  {
    id: 'francoski-buldog',
    name: 'Francoski buldog',
    emoji: '🐩',
    shortDescription: 'Družaben, igriv in prilagodljiv pes.',
    description:
      'Francoski buldog je majhen, miren in prilagodljiv pes, ki se dobro počuti v stanovanju. Ne potrebuje veliko gibanja, ne prenaša pa vročine.',
    size: 'small',
    energy: 'low',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '10–12 let',
    weight: '8–14 kg',
  },
  {
    id: 'bigel',
    name: 'Bigel',
    emoji: '🐾',
    shortDescription: 'Radoveden, vesel in prijazen pes.',
    description:
      'Bigel je srednje velik, vesel pes z odličnim vohom. Je družaben in rad v družbi, a zna biti trmast, zato potrebuje potrpežljivo vzgojo.',
    size: 'medium',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: true,
    lifespan: '12–15 let',
    weight: '9–11 kg',
  },
  {
    id: 'kavalir-king-charles',
    name: 'Kavalir King Charles španjel',
    emoji: '🦮',
    shortDescription: 'Nežen, ljubeč in miren pes.',
    description:
      'Kavalir je majhen in zelo ljubeč pes, ki se hitro naveže na družino. Dobro se počuti v stanovanju in je odlična izbira za prvega psa.',
    size: 'small',
    energy: 'medium',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '12–15 let',
    weight: '5–8 kg',
  },
  {
    id: 'border-koli',
    name: 'Border koli',
    emoji: '🐕',
    shortDescription: 'Izjemno pameten in delaven pes.',
    description:
      'Border koli velja za najpametnejšo pasmo. Potrebuje ogromno gibanja in dela, sicer postane nemiren. Primeren je za zelo aktivne in izkušene lastnike.',
    size: 'medium',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '12–15 let',
    weight: '14–20 kg',
  },
  {
    id: 'mops',
    name: 'Mops',
    emoji: '🐶',
    shortDescription: 'Zabaven, miren in družaben pes.',
    description:
      'Mops je majhen, zabaven pes, ki obožuje ljudi. Ne potrebuje dolgih sprehodov, zato je primeren za stanovanje in manj aktivne lastnike.',
    size: 'small',
    energy: 'low',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '12–15 let',
    weight: '6–8 kg',
  },
];

export const sizeLabels: Record<BreedSize, string> = {
  small: 'Majhen',
  medium: 'Srednje velik',
  large: 'Velik',
};

export const energyLabels: Record<EnergyLevel, string> = {
  low: 'Nizka',
  medium: 'Srednja',
  high: 'Visoka',
};

export function findBreedById(id: string): Breed | undefined {
  return breeds.find((breed) => breed.id === id);
}
