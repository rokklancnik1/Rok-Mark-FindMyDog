# 🐾 FindMyDog

## Člana skupine

- Rok Klančnik
- Mark Kričej

## Opis aplikacije

FindMyDog je mobilna aplikacija, ki uporabniku pomaga najti pasmo psa, ki najbolj ustreza njegovemu življenjskemu slogu. Na zaslonu **Pasme** si lahko ogleda različne pasme in njihove značilnosti, v **Vprašalniku** pa odgovori na nekaj vprašanj (bivanje, aktivnost, velikost psa, izkušnje), nato pa mu aplikacija priporoči primerno pasmo.

Aplikacija je narejena z ogrodjem **React Native** in **Expo** (navigacija z **Expo Router**).

## Zgradba projekta

```
src/
├── app/                  # zasloni (vsaka datoteka je en zaslon)
│   ├── _layout.tsx       # navigacija z zavihki
│   ├── index.tsx         # začetni zaslon
│   ├── explore.tsx       # seznam pasem
│   └── questionnaire.tsx # vprašalnik (useState)
├── components/
│   └── dog-card.tsx      # lastna komponenta s props
├── utils/
│   └── breeds.ts         # podatki o pasmah in pomožne funkcije
└── theme.ts              # skupne barve in slogi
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
