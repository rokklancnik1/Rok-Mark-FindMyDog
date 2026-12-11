# 🐾 FindMyDog — v0.1

## Člana skupine

- Rok Klančnik
- Mark _[priimek]_

## Opis aplikacije

FindMyDog je mobilna aplikacija, ki uporabniku pomaga najti pasmo psa, ki najbolj ustreza njegovemu življenjskemu slogu. Uporabnik izpolni kratek vprašalnik (bivanje, aktivnost, želena velikost psa, izkušnje), aplikacija pa mu na podlagi odgovorov priporoči najprimernejšo pasmo. Pasme si lahko ogleda podrobneje, jih shrani med priljubljene in si shrani rezultate iskanj.

Aplikacija je narejena z ogrodjem **React Native** in **Expo** (navigacija z **Expo Router**, shranjevanje z **AsyncStorage**).

## Funkcionalnosti (v0.1)

1. **Vprašalnik s priporočilom pasme:** 4 vprašanja, prikaz napredka in izračun ujemanja vsake pasme v odstotkih. Prikaže najprimernejšo pasmo in lestvico vseh pasem.
2. **Priljubljene pasme:** pasmo dodaš ali odstraniš na zaslonu s podrobnostmi, seznam vidiš v zavihku *Priljubljene*.
3. **Profil in zgodovina iskanj:** obrazec (ime, starost, kraj) s preverjanjem vnosa in sporočili o napakah. Rezultate vprašalnika lahko shraniš in kasneje pregledaš ali izbrišeš.
4. **Seznam pasem z iskanjem** in zaslon s **podrobnostmi pasme** (gumb nazaj).
5. **Lokalno shranjevanje:** profil, priljubljene in zgodovina ostanejo shranjeni tudi po ponovnem zagonu aplikacije.
6. **Povratne informacije:** sporočila ob uspešnem shranjevanju, ob napaki in prikaz, ko je seznam prazen.

## Zaslonski posnetki

| Domov | Pasme | Podrobnosti |
| :---: | :---: | :---: |
| ![Domov](docs/screenshots/domov.png) | ![Pasme](docs/screenshots/pasme.png) | ![Podrobnosti](docs/screenshots/podrobnosti.png) |

| Vprašalnik | Priljubljene | Profil |
| :---: | :---: | :---: |
| ![Vprašalnik](docs/screenshots/vprasalnik.png) | ![Priljubljene](docs/screenshots/priljubljene.png) | ![Profil](docs/screenshots/profil.png) |

## Zgradba projekta

```
src/
├── app/                      # zasloni (Expo Router)
│   ├── _layout.tsx           # Stack navigacija + ponudnik podatkov
│   ├── (tabs)/               # zavihki
│   │   ├── _layout.tsx
│   │   ├── index.tsx         # Domov
│   │   ├── explore.tsx       # Pasme (iskanje)
│   │   ├── questionnaire.tsx # Vprašalnik
│   │   ├── favorites.tsx     # Priljubljene
│   │   └── profile.tsx       # Profil (obrazec + zgodovina)
│   └── breed/[id].tsx        # Podrobnosti pasme
├── components/               # ponovno uporabne komponente
├── context/                  # skupno stanje aplikacije (AsyncStorage)
├── data/                     # testni podatki (pasme, vprašanja)
├── hooks/                    # lastni React hooki
├── utils/                    # pomožne funkcije (priporočilo, validacija, shranjevanje)
└── theme.ts                  # barve, pisave in razmiki
docs/                         # seznam nalog, dnevnik dela, testiranje, posnetki
```

## Navodila za zagon

1. Namesti [Node.js (LTS)](https://nodejs.org) in [Git](https://git-scm.com), na telefon pa aplikacijo **Expo Go** (App Store / Google Play).
2. Kloniraj repozitorij in odpri mapo projekta:

   ```bash
   git clone https://github.com/rokklancnik1/Rok-Mark-FindMyDog.git
   cd Rok-Mark-FindMyDog
   ```

3. Namesti odvisnosti:

   ```bash
   npm install
   ```

4. Zaženi razvojni strežnik:

   ```bash
   npx expo start
   ```

5. S telefonom skeniraj QR kodo (Android: v aplikaciji Expo Go, iPhone: s kamero). Telefon in računalnik morata biti v istem omrežju Wi‑Fi. Če povezava ne deluje (npr. šolsko omrežje), zaženi `npx expo start --tunnel`.

> V Windows PowerShellu lahko `npx` javi napako *running scripts is disabled*. V tem primeru uporabi `npx.cmd` (npr. `npx.cmd expo start --tunnel`).

## Znane pomanjkljivosti

- Podatki o pasmah so testni podatki v datoteki `src/data/breeds.ts` (23 pasem). Ni še strežnika.
- Namesto fotografij pasem so prikazani emojiji.
- Ujemanje v odstotkih je izračunano preprosto, iz 4 lastnosti pasme (velikost, energija, primernost za stanovanje in za začetnike).
- Podatki so shranjeni samo na napravi, zato se ne prenesejo na drug telefon.
- V Expo Go se prikaže ikona aplikacije Expo Go. Lastna ikona je vidna šele v samostojni gradnji (`eas build`).

## Načrt za naslednjo različico (v0.2)

- Fotografije pasem in več pasem (pridobljenih s strežnika ali javnega API-ja).
- Natančnejši vprašalnik (alergije, otroci, čas za psa, stroški).
- Filtriranje seznama pasem po velikosti in energiji.
- Primerjava dveh pasem.
- Seznam zavetišč v bližini in povezave do psov za posvojitev.

## Projektno delo

- [Seznam nalog](docs/seznam-nalog.md)
- [Dnevnik dela](docs/dnevnik-dela.md)
- [Testiranje z uporabniki](docs/testiranje.md)

## Licence

- Koda aplikacije: [MIT](LICENSE).
- Ikona aplikacije (taca) je lastno delo.
- Emojiji se prikazujejo s sistemsko pisavo naprave (niso vključeni v projekt).
- Uporabljene knjižnice (Expo, React Native, Expo Router, AsyncStorage) so odprtokodne z licenco MIT.
