import florianImg from '../assets/Florian.jpg';
import kyloImg from '../assets/Kylo.jpeg';
import moImg from '../assets/Mo.jpeg';
import jeyImg from '../assets/Jey.jpeg';
import annoImg from '../assets/Anno-smooth.jpg';
import fabianImg from '../assets/Fabian.png';
import nilsImg from '../assets/Nils.png';
import dennisImg from '../assets/Dennis.png';
import sonjaValImg from '../assets/Sonja(VAL).png';
import adamValImg from '../assets/Adam(VAL).jpg';
import philipValImg from '../assets/Philip(VAL).png';
import maxValImg from '../assets/Maximillian(VAL).jpg';
import dinoValImg from '../assets/Dino.png';
import manuelImg from '../assets/Manuel.jpeg';
import lucaImg from '../assets/Luca.jpg';
import sassiImg from '../assets/Sassi.jpg';
import joeImg from '../assets/Joe.jpg';
import liamImg from '../assets/Liam.png';

// Platzhalter-URL für Spieler ohne eigenes Bild
export const placeholderBase = 'https://placehold.co/400x400/0F1E30/C89B3C?text=';

// Der aktualisierte Kader, aufgeteilt in Gruppen
export const players = [
  // --- MANAGEMENT ---
  {
    name: "Florian 'Ossi' Wolf",
    role: 'Owner / Management',
    gamertag: 'Ossi',
    twitch: 'baertiger_ossi98',
    image: florianImg,
    imagePosition: '50% 35%',
    group: 'Management',
  },

  // --- TEAM 1 ---
  {
    name: 'Nils "Noran" Gellenbeck',
    role: 'Toplane',
    gamertag: 'Dietrich Aden',
    image: nilsImg,
    imagePosition: '40% 45%',
    group: 'Team 1',
  },
  {
    name: 'Dennis Roelofs',
    role: 'Jungler',
    gamertag: 'KOI eraZer',
    twitch: 'koi_kazer',
    image: dennisImg,
    group: 'Team 1',
  },
  {
    name: 'Jey',
    role: 'Midlane',
    gamertag: 'SlimShady',
    image: jeyImg,
    imagePosition: '50% 25%',
    imageSource: {
      label: 'UHDpaper.com',
      url: 'https://www.uhdpaper.com/2024/03/peacemaker-high-noon-yone-4k-8k-3181o.html?m=1',
    },
    group: 'Team 1',
  },
  {
    name: 'Moritz Wulfken',
    role: 'ADC',
    gamertag: 'KOI Frutti',
    image: moImg,
    imagePosition: '50% 35%',
    imageSource: {
      label: 'artstation.com',
      url: 'https://www.artstation.com/artwork/gRDZkm?album_id=53720',
    },
    group: 'Team 1',
  },
  {
    name: 'Anno',
    role: 'Supporter',
    gamertag: 'BrokenPromises',
    image: annoImg,
    imagePosition: '50% 30%',
    imageFit: 'cover',
    group: 'Team 1',
  },
  {
    name: 'Kyle Steven Tauchmann',
    role: 'Toplane',
    gamertag: 'Kylo',
    image: kyloImg,
    imagePosition: '50% 30%',
    group: 'Team 1',
  },
  {
    name: 'Manuel Rankl',
    role: 'HeadCoach League of Legends',
    image: manuelImg,
    group: 'Team 1',
  },
  {
    name: 'Luca Aulehla',
    role: 'Content Creator KOI eSports',
    image: lucaImg,
    twitch: 'lauchgruen',
    imagePosition: '60% 55%',
    group: 'Team 1',
  },


  // --- VALORANT ---
  {
    name: 'Sonja',
    gamertag: 'ynnuSynnuF',
    image: sonjaValImg,
    countryCode: 'at',
    countryName: 'Österreich',
    group: 'Valorant',
  },
  {
    name: 'Phillipp',
    gamertag: 'Phuezzz',
    image: philipValImg,
    countryCode: 'at',
    countryName: 'Österreich',
    group: 'Valorant',
  },
  {
    name: 'Adam',
    gamertag: 'Uzzzi',
    image: adamValImg,
    countryCode: 'se',
    countryName: 'Schweden',
    group: 'Valorant',
  },
  {
    name: 'Maximillian',
    gamertag: 'zyvean',
    image: maxValImg,
    twitch: 'zyveanvlr',
    countryCode: 'at',
    countryName: 'Östereich',
    group: 'Valorant',
  },
  {
    name: 'Dino Dabesk',
    gamertag: 'Dynoh',
    image: dinoValImg,
    imageFit: 'contain',
    imagePosition: '50% 50%',
    countryCode: 'de',
    countryName: 'Deutschland',
    group: 'Valorant',
  },
  {
    name: 'Sassi',
    role: 'Content Creator',
    twitch: 'sas_a',
    image: sassiImg,
    imagePosition: '50% 45%',
    group: 'Valorant',
  },


  // --- ROCKET LEAGUE ---
  {
    name: 'Joe',
    gamertag: 'Brotherhood3402',
    image: joeImg,
    imagePosition: '50% 35%',
    countryCode: 'eng',
    countryName: 'England',
    group: 'Rocket League',
  },
  {
    name: 'Liam Degel',
    gamertag: 'KOI Liam',
    image: liamImg,
    imagePosition: '50% 35%',
    countryCode: 'de',
    countryName: 'Deutschland',
    group: 'Rocket League',
  },
];

export const GAME_TEAMS = {
  'league-of-legends': {
    eyebrow: 'Spiele • League of Legends',
    title: 'KOI eSport (League of Legends)',
    groups: [{ groupName: 'Team 1', title: 'Spieler & Coaching' }],
  },
  valorant: {
    eyebrow: 'Spiele • Valorant',
    title: 'KOI eSport (Valorant)',
    groups: [{ groupName: 'Valorant', title: 'Spieler' }],
  },
  rocketleague: {
    eyebrow: 'Spiele • Rocket League',
    title: 'KOI eSport (Rocket League)',
    groups: [{ groupName: 'Rocket League', title: 'Spieler' }],
  },
};
