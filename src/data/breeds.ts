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
  {
    id: 'kraski-ovcar',
    name: 'Kraški ovčar',
    emoji: '🐕‍🦺',
    shortDescription: 'Slovenska avtohtona pasma, pogumen čuvaj.',
    description:
      'Kraški ovčar je slovenska pasma, ki je bila vzgojena za varovanje čred. Je zvest družini, do tujcev pa zadržan. Potrebuje prostor, dvorišče in izkušenega lastnika.',
    size: 'large',
    energy: 'medium',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '11–13 let',
    weight: '26–42 kg',
  },
  {
    id: 'pudelj',
    name: 'Pudelj (srednji)',
    emoji: '🐩',
    shortDescription: 'Pameten, eleganten pes, ki se ne linja.',
    description:
      'Pudelj je zelo inteligenten in se hitro uči. Skoraj se ne linja, zato je primeren tudi za ljudi z alergijami. Potrebuje redno striženje dlake.',
    size: 'medium',
    energy: 'medium',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '12–15 let',
    weight: '10–15 kg',
  },
  {
    id: 'bison-frize',
    name: 'Bišon frize',
    emoji: '🐩',
    shortDescription: 'Vesel, nežen in prijazen pes.',
    description:
      'Bišon frize je majhen, vedno dobre volje in prijazen do vseh. Dobro se znajde v stanovanju, potrebuje pa redno nego kodraste dlake.',
    size: 'small',
    energy: 'medium',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '14–15 let',
    weight: '5–8 kg',
  },
  {
    id: 'jorkshirski-terier',
    name: 'Jorkširski terier',
    emoji: '🐶',
    shortDescription: 'Majhen, a pogumen in živahen pes.',
    description:
      'Jorkširski terier je eden najmanjših psov, a z veliko samozavesti. Je primeren za stanovanje, rad je v središču pozornosti.',
    size: 'small',
    energy: 'medium',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '13–16 let',
    weight: '2–3 kg',
  },
  {
    id: 'civava',
    name: 'Čivava',
    emoji: '🐶',
    shortDescription: 'Najmanjša pasma, zelo navezana na lastnika.',
    description:
      'Čivava je najmanjša pasma psov. Potrebuje malo gibanja in malo prostora, a je občutljiva na mraz in se močno naveže na enega človeka.',
    size: 'small',
    energy: 'low',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '14–16 let',
    weight: '1,5–3 kg',
  },
  {
    id: 'maltezan',
    name: 'Maltežan',
    emoji: '🐩',
    shortDescription: 'Nežen in miren družabni pes.',
    description:
      'Maltežan je majhen pes z dolgo belo dlako. Je miren, ljubeč in idealen za stanovanje ter za lastnike, ki nimajo veliko časa za dolge sprehode.',
    size: 'small',
    energy: 'low',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '12–15 let',
    weight: '3–4 kg',
  },
  {
    id: 'sih-cu',
    name: 'Ših cu',
    emoji: '🐶',
    shortDescription: 'Prijazen, miren in prilagodljiv pes.',
    description:
      'Ših cu je majhen pes, ki je bil vzgojen za druženje z ljudmi. Je miren, prijazen do otrok in se dobro počuti v stanovanju.',
    size: 'small',
    energy: 'low',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '10–16 let',
    weight: '4–7 kg',
  },
  {
    id: 'jack-russell-terier',
    name: 'Jack Russell terier',
    emoji: '🐕',
    shortDescription: 'Neutruden, igriv in zelo energičen pes.',
    description:
      'Jack Russell terier je majhen, a izjemno energičen. Potrebuje veliko gibanja in zaposlitve, sicer začne kopati in lajati. Primeren za aktivne lastnike.',
    size: 'small',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '13–16 let',
    weight: '6–8 kg',
  },
  {
    id: 'angleski-koker-spanjel',
    name: 'Angleški koker španjel',
    emoji: '🦮',
    shortDescription: 'Vesel, ljubeč in rad se igra.',
    description:
      'Koker španjel je srednje velik, vesel pes, ki obožuje sprehode in igro. Je prijazen do otrok in primeren za družine ter začetnike.',
    size: 'medium',
    energy: 'medium',
    apartmentFriendly: true,
    beginnerFriendly: true,
    lifespan: '12–14 let',
    weight: '13–15 kg',
  },
  {
    id: 'sibirski-haski',
    name: 'Sibirski haski',
    emoji: '🐺',
    shortDescription: 'Vzdržljiv, svobodoljuben in družaben pes.',
    description:
      'Sibirski haski je bil vzgojen za vleko sani. Potrebuje ogromno gibanja, rad pobegne in ni najboljši za vročino. Primeren je za zelo aktivne in izkušene lastnike.',
    size: 'medium',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '12–14 let',
    weight: '16–27 kg',
  },
  {
    id: 'avstralski-ovcar',
    name: 'Avstralski ovčar',
    emoji: '🐕',
    shortDescription: 'Pameten, delaven in zelo aktiven pes.',
    description:
      'Avstralski ovčar je pastirski pes z ogromno energije. Potrebuje vsakodnevno dolgo gibanje in miselne izzive, zato je primeren za športne lastnike.',
    size: 'medium',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '12–15 let',
    weight: '16–32 kg',
  },
  {
    id: 'bokser',
    name: 'Bokser',
    emoji: '🐕',
    shortDescription: 'Igriv, energičen in zaščitniški pes.',
    description:
      'Bokser je močan in zelo igriv pes, ki obožuje otroke. Potrebuje veliko gibanja in dosledno vzgojo, saj je v mladosti zelo razposajen.',
    size: 'large',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '10–12 let',
    weight: '25–32 kg',
  },
  {
    id: 'dalmatinec',
    name: 'Dalmatinec',
    emoji: '🐕',
    shortDescription: 'Pikast, vzdržljiv in energičen pes.',
    description:
      'Dalmatinec je znan po pikah in vzdržljivosti. Potrebuje veliko teka in gibanja, sicer postane nemiren. Primeren za aktivne lastnike z dvoriščem.',
    size: 'large',
    energy: 'high',
    apartmentFriendly: false,
    beginnerFriendly: false,
    lifespan: '11–13 let',
    weight: '20–32 kg',
  },
  {
    id: 'bernski-plansarski-pes',
    name: 'Bernski planšarski pes',
    emoji: '🐕',
    shortDescription: 'Velik, miren in zelo prijazen pes.',
    description:
      'Bernski planšarski pes je velik, nežen velikan. Je potrpežljiv z otroki in miren, potrebuje pa prostor in ne prenaša vročine.',
    size: 'large',
    energy: 'medium',
    apartmentFriendly: false,
    beginnerFriendly: true,
    lifespan: '7–10 let',
    weight: '35–55 kg',
  },
  {
    id: 'bernardinec',
    name: 'Bernardinec',
    emoji: '🐕',
    shortDescription: 'Ogromen, miren in potrpežljiv pes.',
    description:
      'Bernardinec je eden največjih psov. Je miren in prijazen, ne potrebuje veliko gibanja, potrebuje pa veliko prostora in hrane.',
    size: 'large',
    energy: 'low',
    apartmentFriendly: false,
    beginnerFriendly: true,
    lifespan: '8–10 let',
    weight: '60–90 kg',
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
