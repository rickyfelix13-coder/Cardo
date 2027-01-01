import { existsSync } from "fs";
import { join } from "path";
import { beatFileName } from "./catalog.js";

const PRIVATE_DIR = join(process.cwd(), "private");

export function guidePath() {
  return join(PRIVATE_DIR, "guide", "the-discipline-blueprint.pdf");
}

export function beatPath(beatId, tier) {
  return join(PRIVATE_DIR, "beats", beatFileName(beatId, tier));
}

export function fileReady(path) {
  return existsSync(path);
}

export function freeBeatUrl() {
  return process.env.FREE_BEAT_URL || "/downloads/PLACEHOLDER-REPLACE-WITH-FREE-TAGGED-BEAT.txt";
}
