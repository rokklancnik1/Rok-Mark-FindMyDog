# 🐾 FindMyDog — v0.1

## Člana skupine

- Rok Klančnik
- Mark _[priimek]_

## Opis aplikacije

FindMyDog je mobilna aplikacija, ki uporabniku pomaga najti pasmo psa, ki najbolj ustreza njegovemu življenjskemu slogu. Uporabnik izpolni kratek vprašalnik (bivanje, aktivnost, želena velikost psa, izkušnje), aplikacija pa mu na podlagi odgovorov priporoči najprimernejšo pasmo. Pasme si lahko ogleda podrobneje, jih shrani med priljubljene in si shrani rezultate iskanj.

Aplikacija je narejena z ogrodjem **React Native** in **Expo** (navigacija z **Expo Router**, shranjevanje z **AsyncStorage**).

## Funkcionalnosti (v0.1)

1. **Registracija in prijava:** vsak uporabnik ima svoj račun in svoje podatke (priljubljene, profil, zgodovino). Uporabnik ostane prijavljen tudi po ponovnem zagonu aplikacije.
2. **Vprašalnik s priporočilom pasme:** 4 vprašanja, prikaz napredka in izračun ujemanja vsake pasme v odstotkih. Prikaže najprimernejšo pasmo in lestvico vseh pasem.
3. **Priljubljene pasme:** pasmo dodaš ali odstraniš na zaslonu s podrobnostmi, seznam vidiš v zavihku *Priljubljene*.
4. **Profil in zgodovina iskanj:** obrazec (ime, starost, kraj) s preverjanjem vnosa in sporočili o napakah. Rezultate vprašalnika lahko shraniš in kasneje pregledaš ali izbrišeš.
5. **57 pasem z resničnimi fotografijami**, iskanjem in zaslonom s **podrobnostmi pasme** (gumb nazaj).
6. **Lokalno shranjevanje:** računi, profil, priljubljene in zgodovina ostanejo shranjeni tudi po ponovnem zagonu aplikacije.
7. **Povratne informacije:** sporočila ob uspešnem shranjevanju, ob napaki in prikaz, ko je seznam prazen.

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
│   ├── _layout.tsx           # Stack navigacija, zaščita zaslonov (prijava)
│   ├── login.tsx             # Prijava
│   ├── register.tsx          # Registracija
│   ├── (tabs)/               # zavihki (samo za prijavljene)
│   │   ├── _layout.tsx
│   │   ├── index.tsx         # Domov
│   │   ├── explore.tsx       # Pasme (iskanje)
│   │   ├── questionnaire.tsx # Vprašalnik
│   │   ├── favorites.tsx     # Priljubljene
│   │   └── profile.tsx       # Profil (obrazec + zgodovina)
│   └── breed/[id].tsx        # Podrobnosti pasme
├── components/               # ponovno uporabne komponente
├── context/                  # prijava (auth) in podatki uporabnika (AsyncStorage)
├── data/                     # testni podatki (pasme, vprašanja, fotografije)
├── hooks/                    # lastni React hooki
├── utils/                    # pomožne funkcije (priporočilo, validacija, shranjevanje)
└── theme.ts                  # barve, pisave in razmiki
scripts/fetch-breed-images.js # poišče fotografije pasem na Wikimedia Commons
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

- Podatki o pasmah so testni podatki v datoteki `src/data/breeds.ts` (57 pasem). Ni še strežnika.
- Računi in podatki so shranjeni samo na telefonu: račun ne deluje na drugem telefonu. Gesla so shranjena zgoščeno (SHA-256 s soljo), a lokalna prijava ni tako varna kot prijava prek strežnika.
- Fotografije se nalagajo z interneta. Brez povezave se namesto fotografije prikaže emoji.
- Ujemanje v odstotkih je izračunano preprosto, iz 4 lastnosti pasme (velikost, energija, primernost za stanovanje in za začetnike), zato ima lahko več pasem enak odstotek.
- V Expo Go se prikaže ikona aplikacije Expo Go. Lastna ikona je vidna šele v samostojni gradnji (`eas build`).

## Načrt za naslednjo različico (v0.2)

- Prijava prek strežnika (npr. Firebase ali Supabase), da so podatki dostopni z več naprav.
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
- **Fotografije pasem** so z [Wikimedia Commons](https://commons.wikimedia.org) in imajo proste licence (CC BY, CC BY-SA, javna domena ...). Avtor in licenca sta prikazana pod fotografijo na zaslonu s podrobnostmi (s povezavo na izvirnik). Seznam vseh avtorjev in licenc je v [`src/data/breed-images.json`](src/data/breed-images.json).
- Emojiji se prikazujejo s sistemsko pisavo naprave (niso vključeni v projekt).
- Uporabljene knjižnice (Expo, React Native, Expo Router, AsyncStorage, expo-crypto, expo-image) so odprtokodne z licenco MIT.
