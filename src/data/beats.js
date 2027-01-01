export const FEATURED_BEATS = [
  { id: "escargo", title: "Escargo", bpm: 142, key: "F minor", mood: "aggressive", duration: "1:00", preview: "/previews/escargo-preview.mp3", cover: "/covers/escargo.jpg" },
  { id: "dirty-strings", title: "Dirty Strings", bpm: 136, key: "G minor", mood: "aggressive", duration: "1:00", preview: "/previews/dirty-strings-preview.mp3", cover: "/covers/dirty-strings.jpg" },
  { id: "good-cop", title: "Good Cop", bpm: 192, key: "G# minor", mood: "aggressive", duration: "1:00", preview: "/previews/good-cop-preview.mp3", cover: "/covers/good-cop.jpg" },
  { id: "omen", title: "Omen", bpm: 64, key: "C# minor", mood: "dark", duration: "1:00", preview: "/previews/omen-preview.mp3", cover: "/covers/omen.jpg" },
  { id: "napalm", title: "Napalm", bpm: 128, key: "A# minor", mood: "aggressive", duration: "1:00", preview: "/previews/napalm-preview.mp3", cover: "/covers/napalm.jpg" },
  { id: "trumpet-flower", title: "Trumpet Flower", bpm: 174, key: "F minor", mood: "aggressive", duration: "1:00", preview: "/previews/trumpet-flower-preview.mp3", cover: "/covers/trumpet-flower.jpg" },
  { id: "divine", title: "Divine", bpm: 92, key: "E minor", mood: "dark", duration: "1:00", preview: "/previews/divine-preview.mp3", cover: "/covers/divine.jpg" },
  { id: "garden-roses", title: "Garden Roses", bpm: 128, key: "C# major", mood: "uplifting", duration: "1:00", preview: "/previews/garden-roses-preview.mp3", cover: "/covers/garden-roses.jpg" },
  { id: "coconut-beach", title: "Coconut Beach", bpm: 111, key: "D# minor", mood: "dark", duration: "1:00", preview: "/previews/coconut-beach-preview.mp3", cover: "/covers/coconut-beach.jpg" },
  { id: "monte-carlo", title: "Monte Carlo", bpm: 97, key: "C minor", mood: "aggressive", duration: "1:00", preview: "/previews/monte-carlo-preview.mp3", cover: "/covers/monte-carlo.jpg" },
];

export const MORE_BEATS = [
  { id: "throw-it-in", title: "Throw It In", bpm: 87, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/throw-it-in-1" },
  { id: "plane-site", title: "Plane Site", bpm: 128, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/plane-site" },
  { id: "need-you", title: "Need You", bpm: 157, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/needyou" },
  { id: "i-know", title: "I Know", bpm: 140, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/i-know" },
  { id: "goonies", title: "Goonies", bpm: 142, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/goonies" },
  { id: "comeback", title: "Comeback", bpm: 133, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/comeback" },
  { id: "blue-work", title: "Blue Work", bpm: 136, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/blue-work" },
  { id: "blow-it-off", title: "Blow It Off", bpm: 160, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/blowitoff" },
  { id: "2030-sound", title: "2030 Sound", bpm: 130, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/2030sound" },
  { id: "turkish", title: "Turkish", bpm: 147, duration: "3:00", soundcloud: "https://soundcloud.com/ricky_felix/turkish" },
];

export const BEATS = [...FEATURED_BEATS, ...MORE_BEATS];

export function getStoreBeat(id) {
  return BEATS.find((beat) => beat.id === id) || null;
}

export const LICENSE = {
  lease: {
    id: "lease",
    label: "Lease",
    price: 29.99,
    summary: "MP3 lease for releasing a song.",
    perks: ["Tagged MP3", "Non-exclusive", "Up to 5,000 streams", "1 music video"],
  },
  exclusive: {
    id: "exclusive",
    label: "Exclusive",
    price: 149.99,
    summary: "Own the beat outright.",
    perks: ["Untagged WAV", "Full exclusivity", "Unlimited streams", "Stems included"],
  },
};
