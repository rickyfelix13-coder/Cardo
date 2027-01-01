// Add a new type-beat page by appending one object here.
// The build writes the page HTML, sitemap entry, title, and meta description.
export const TYPE_BEATS = [
  {
    slug: "escargo",
    title: "Escargo",
    artist: "Future",
    bpm: 142,
    youtubeId: "E8nyXz927kU",
    youtubeUrl: "https://youtu.be/E8nyXz927kU",
    leaseUrl: "https://traktrain.com/t/1730041",
    seoTitle: "Future Type Beat Escargo | Dark Trap Beat | CardoESC",
    seoDescription:
      "Future type beat Escargo by CardoESC. Dark, spacey trap instrumental at 142 BPM. Watch the beat and lease it on Traktrain.",
    description:
      "Escargo is a Future type beat from CardoESC: a dark trap instrumental with a spacey pocket, hard drums, and room for a melodic rap verse. Built at 142 BPM for artists looking for a Future-style beat they can lease and record on today.",
  },
  {
    slug: "dirty-strings",
    title: "Dirty Strings",
    artist: "Pop Smoke",
    bpm: 136,
    youtubeId: "R9KxeMt0x_U",
    youtubeUrl: "https://youtu.be/R9KxeMt0x_U",
    leaseUrl: "https://traktrain.com/t/1730039",
    seoTitle: "Pop Smoke Type Beat Dirty Strings | Dark Drill Beat | CardoESC",
    seoDescription:
      "Pop Smoke type beat Dirty Strings by CardoESC. Dark drill instrumental at 136 BPM. Watch the beat and lease it on Traktrain.",
    description:
      "Dirty Strings is a Pop Smoke type beat from CardoESC: a dark drill instrumental with tense strings, sliding drums, and a heavy low end. At 136 BPM it fits Brooklyn drill verses and hard hook writing. Lease the beat on Traktrain.",
  },
  {
    slug: "good-cop",
    title: "Good Cop",
    artist: "Playboi Carti",
    bpm: 192,
    youtubeId: "78_SP1c2uNI",
    youtubeUrl: "https://youtu.be/78_SP1c2uNI",
    leaseUrl: "https://traktrain.com/t/1730046",
    seoTitle: "Playboi Carti Type Beat Good Cop | Rage Trap Beat | CardoESC",
    seoDescription:
      "Playboi Carti type beat Good Cop by CardoESC. Hard rage trap instrumental at 192 BPM. Watch the beat and lease it on Traktrain.",
    description:
      "Good Cop is a Playboi Carti type beat from CardoESC: a hard rage trap instrumental with bright synths, fast drums, and a 192 BPM bounce. Made for high-energy verses in the Carti lane. Watch it here, then lease the beat on Traktrain.",
  },
];

export function getTypeBeat(slug) {
  return TYPE_BEATS.find((beat) => beat.slug === slug) || null;
}
