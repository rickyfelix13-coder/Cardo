import { freeBeatSignupEnabled } from "./_lib/config.js";
import { subscribeEmail } from "./_lib/email.js";
import { freeBeatUrl } from "./_lib/files.js";
import { readJson, send } from "./_lib/http.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return send(res, 405, { error: "Method not allowed" });
  }

  if (!freeBeatSignupEnabled()) {
    return send(res, 503, { error: "The free beat signup is not available yet." });
  }

  const body = readJson(req);
  if (body.company) {
    return send(res, 200, { ok: true, downloadUrl: freeBeatUrl() });
  }

  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return send(res, 400, { error: "Enter a valid email address." });
  }

  const result = await subscribeEmail(email);
  if (!result.ok) {
    return send(res, result.status || 500, { error: result.error });
  }

  return send(res, 200, {
    ok: true,
    downloadUrl: freeBeatUrl(),
    placeholder: freeBeatUrl().includes("PLACEHOLDER"),
  });
}
