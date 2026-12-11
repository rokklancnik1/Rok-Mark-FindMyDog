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

export type Credentials = {
  username: string;
  password: string;
  confirmPassword?: string;
};

export type CredentialErrors = Partial<Record<keyof Credentials, string>>;

/** Preveri podatke za registracijo. */
export function validateRegistration(credentials: Credentials): CredentialErrors {
  const errors: CredentialErrors = {};
  const username = credentials.username.trim();
  const { password, confirmPassword } = credentials;

  if (username.length === 0) {
    errors.username = 'Vpiši uporabniško ime.';
  } else if (username.length < 3 || username.length > 20) {
    errors.username = 'Uporabniško ime mora imeti od 3 do 20 znakov.';
  } else if (!/^[a-zA-Z0-9_.]+$/.test(username)) {
    errors.username = 'Uporabi samo črke brez šumnikov, številke, piko in podčrtaj.';
  }

  if (password.length === 0) {
    errors.password = 'Vpiši geslo.';
  } else if (password.length < 6) {
    errors.password = 'Geslo mora imeti vsaj 6 znakov.';
  } else if (!/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
    errors.password = 'Geslo mora vsebovati vsaj eno črko in eno številko.';
  }

  if (confirmPassword !== password) {
    errors.confirmPassword = 'Gesli se ne ujemata.';
  }

  return errors;
}

/** Preveri, ali sta pri prijavi izpolnjeni obe polji. */
export function validateLogin(credentials: Credentials): CredentialErrors {
  const errors: CredentialErrors = {};
  if (credentials.username.trim().length === 0) errors.username = 'Vpiši uporabniško ime.';
  if (credentials.password.length === 0) errors.password = 'Vpiši geslo.';
  return errors;
}

export function hasErrors(errors: object): boolean {
  return Object.values(errors).some(Boolean);
}
