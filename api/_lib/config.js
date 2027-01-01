export function exclusivesEnabled() {
  return process.env.EXCLUSIVES_ENABLED === "true";
}

export function freeBeatSignupEnabled() {
  const provider = String(process.env.EMAIL_PROVIDER || "").trim();
  const url = String(process.env.FREE_BEAT_URL || "").trim();
  return Boolean(provider && url && !url.includes("PLACEHOLDER"));
}
