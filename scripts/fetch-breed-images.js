#!/usr/bin/env node
/**
 * Poišče fotografije pasem na Wikimedia Commons (prosto licencirane slike)
 * in zapiše povezave ter podatke o avtorju in licenci v
 * src/data/breed-images.json.
 *
 * Zagon: node scripts/fetch-breed-images.js
 */
const fs = require('fs');
const path = require('path');

// id pasme (iz src/data/breeds.ts) -> naslov članka na angleški Wikipediji
const wikipediaTitles = {
  'zlati-prinasalec': 'Golden Retriever',
  labradorec: 'Labrador Retriever',
  'nemski-ovcar': 'German Shepherd',
  'francoski-buldog': 'French Bulldog',
  bigel: 'Beagle',
  'kavalir-king-charles': 'Cavalier King Charles Spaniel',
  'border-koli': 'Border Collie',
  mops: 'Pug',
  'kraski-ovcar': 'Karst Shepherd',
  pudelj: 'Poodle',
  'bison-frize': 'Bichon Frisé',
  'jorkshirski-terier': 'Yorkshire Terrier',
  civava: 'Chihuahua (dog breed)',
  maltezan: 'Maltese dog',
  'sih-cu': 'Shih Tzu',
  'jack-russell-terier': 'Jack Russell Terrier',
  'angleski-koker-spanjel': 'English Cocker Spaniel',
  'sibirski-haski': 'Siberian Husky',
  'avstralski-ovcar': 'Australian Shepherd',
  bokser: 'Boxer (dog)',
  dalmatinec: 'Dalmatian (dog)',
  'bernski-plansarski-pes': 'Bernese Mountain Dog',
  bernardinec: 'St. Bernard (dog)',
  'istrski-kratkodlaki-gonic': 'Istrian Shorthaired Hound',
  rotvajler: 'Rottweiler',
  doberman: 'Dobermann',
  'cane-corso': 'Cane Corso',
  'velika-doga': 'Great Dane',
  novofundlandec: 'Newfoundland dog',
  leonberger: 'Leonberger',
  'nemski-kratkodlaki-ptic': 'German Shorthaired Pointer',
  'vajmarski-ptic': 'Weimaraner',
  vizla: 'Vizsla',
  'irski-seter': 'Irish Setter',
  'belgijski-ovcar-malinois': 'Malinois dog',
  'skotski-ovcar': 'Rough Collie',
  'setlandski-ovcar': 'Shetland Sheepdog',
  samojed: 'Samoyed dog',
  'aljaski-malamut': 'Alaskan Malamute',
  akita: 'Akita (dog)',
  'siba-inu': 'Shiba Inu',
  sarpej: 'Shar Pei',
  'cau-cau': 'Chow Chow',
  'angleski-buldog': 'Bulldog',
  baset: 'Basset Hound',
  vipet: 'Whippet',
  'angleski-hrt': 'Greyhound',
  'velski-korgi': 'Pembroke Welsh Corgi',
  jazbecar: 'Dachshund',
  'bostonski-terier': 'Boston Terrier',
  'pritlikavi-snavcer': 'Miniature Schnauzer',
  'west-highland-terier': 'West Highland White Terrier',
  pomeranec: 'Pomeranian dog',
  'havanski-bison': 'Havanese dog',
  'lhasa-apso': 'Lhasa Apso',
  pekinezer: 'Pekingese',
  papiljon: 'Papillon dog',
};

const headers = { 'User-Agent': 'FindMyDogSchoolProject/0.1 (educational app)' };
const IMAGE_WIDTH = 500;

async function getJson(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

function stripHtml(html = '') {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/\(?\[\[[^\]]*\]\]\)?/g, '') // wiki povezave, npr. [[User talk:...|talk]]
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function chunk(list, size) {
  const chunks = [];
  for (let i = 0; i < list.length; i += size) chunks.push(list.slice(i, i + size));
  return chunks;
}

async function main() {
  const ids = Object.keys(wikipediaTitles);
  const fileByTitle = {};

  // 1. Glavna slika vsakega članka na Wikipediji.
  for (const titles of chunk(Object.values(wikipediaTitles), 40)) {
    const url =
      'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1' +
      '&prop=pageimages&piprop=name&titles=' +
      encodeURIComponent(titles.join('|'));
    const data = await getJson(url);
    const redirects = {};
    for (const r of [...(data.query.normalized || []), ...(data.query.redirects || [])]) {
      redirects[r.to] = r.from;
    }
    for (const page of Object.values(data.query.pages)) {
      let original = page.title;
      while (redirects[original]) original = redirects[original];
      if (page.pageimage) fileByTitle[original] = page.pageimage;
    }
  }

  // 2. Povezava, avtor in licenca vsake slike z Wikimedia Commons.
  const infoByFile = {};
  const files = [...new Set(Object.values(fileByTitle))];
  for (const batch of chunk(files, 40)) {
    const url =
      'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
      `&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=${IMAGE_WIDTH}&titles=` +
      encodeURIComponent(batch.map((file) => `File:${file}`).join('|'));
    const data = await getJson(url);
    const normalized = {};
    for (const n of data.query.normalized || []) normalized[n.to] = n.from;
    for (const page of Object.values(data.query.pages)) {
      const info = page.imageinfo && page.imageinfo[0];
      if (!info) continue; // slika ni na Commons (npr. neprosta slika)
      const meta = info.extmetadata || {};
      const license = stripHtml(meta.LicenseShortName && meta.LicenseShortName.value);
      if (!license || /fair use|non-free/i.test(license)) continue;
      const title = normalized[page.title] || page.title;
      infoByFile[title.replace(/^File:/, '')] = {
        uri: info.thumburl.split('?')[0],
        author: stripHtml(meta.Artist && meta.Artist.value) || 'neznan avtor',
        license,
        source: info.descriptionurl,
      };
    }
  }

  const result = {};
  const missing = [];
  for (const id of ids) {
    const file = fileByTitle[wikipediaTitles[id]];
    const info = file && (infoByFile[file] || infoByFile[file.replace(/_/g, ' ')]);
    if (info) result[id] = info;
    else missing.push(id);
  }

  const output = path.join(__dirname, '..', 'src', 'data', 'breed-images.json');
  fs.writeFileSync(output, JSON.stringify(result, null, 2) + '\n');
  console.log(`Shranjenih slik: ${Object.keys(result).length} / ${ids.length}`);
  if (missing.length) console.log('Brez slike:', missing.join(', '));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
