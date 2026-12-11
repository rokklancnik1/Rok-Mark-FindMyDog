export type Profile = {
  name: string;
  age: string;
  city: string;
};

export type ProfileErrors = Partial<Record<keyof Profile, string>>;

/** Preveri podatke profila in vrne sporočila o napakah (prazno = brez napak). */
export function validateProfile(profile: Profile): ProfileErrors {
  const errors: ProfileErrors = {};
  const name = profile.name.trim();
  const city = profile.city.trim();
  const age = Number(profile.age);

  if (name.length === 0) {
    errors.name = 'Vpiši svoje ime.';
  } else if (name.length < 2) {
    errors.name = 'Ime mora imeti vsaj 2 znaka.';
  } else if (!/^[\p{L} '-]+$/u.test(name)) {
    errors.name = 'Ime lahko vsebuje samo črke.';
  }

  if (profile.age.trim().length === 0) {
    errors.age = 'Vpiši svojo starost.';
  } else if (!/^\d+$/.test(profile.age.trim())) {
    errors.age = 'Starost mora biti celo število.';
  } else if (age < 10 || age > 110) {
    errors.age = 'Starost mora biti med 10 in 110 let.';
  }

  if (city.length === 0) {
    errors.city = 'Vpiši kraj, kjer živiš.';
  } else if (city.length < 2) {
    errors.city = 'Ime kraja mora imeti vsaj 2 znaka.';
  }

  return errors;
}

export function hasErrors(errors: ProfileErrors): boolean {
  return Object.keys(errors).length > 0;
}
