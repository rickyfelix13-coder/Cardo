export const BEATS = [
  { id: "throw-it-in", title: "Throw It In" },
  { id: "plane-site", title: "Plane Site" },
  { id: "need-you", title: "Need You" },
  { id: "i-know", title: "I Know" },
  { id: "goonies", title: "Goonies" },
  { id: "comeback", title: "Comeback" },
  { id: "blue-work", title: "Blue Work" },
  { id: "blow-it-off", title: "Blow It Off" },
  { id: "2030-sound", title: "2030 Sound" },
  { id: "turkish", title: "Turkish" },
];

export const PRICES = {
  lease: 29.99,
  exclusive: 149.99,
  guide: 14,
};

export const LICENSE_COPY = {
  lease: "MP3 Tagged · Non-Exclusive · Up to 5,000 streams",
  exclusive: "WAV Untagged · Full Exclusivity · Unlimited streams · Stems included",
};

export function getBeat(beatId) {
  return BEATS.find((beat) => beat.id === beatId) || null;
}

export function beatFileName(beatId, tier) {
  if (tier === "exclusive") return `${beatId}-exclusive.zip`;
  return `${beatId}-lease.mp3`;
}
