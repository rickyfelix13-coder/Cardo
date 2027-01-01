import crypto from "crypto";

function secret() {
  return process.env.DOWNLOAD_SECRET || process.env.STRIPE_SECRET_KEY || "";
}

export function signDownload({ sessionId, file, exp }) {
  const key = secret();
  if (!key) return null;
  const payload = `${sessionId}.${file}.${exp}`;
  const sig = crypto.createHmac("sha256", key).update(payload).digest("hex");
  return Buffer.from(JSON.stringify({ sessionId, file, exp, sig })).toString("base64url");
}

export function verifyDownload(token) {
  const key = secret();
  if (!key || !token) return null;
  try {
    const data = JSON.parse(Buffer.from(token, "base64url").toString("utf8"));
    if (!data.sessionId || !data.file || !data.exp || !data.sig) return null;
    if (Date.now() > Number(data.exp)) return null;
    const payload = `${data.sessionId}.${data.file}.${data.exp}`;
    const expected = crypto.createHmac("sha256", key).update(payload).digest("hex");
    const a = Buffer.from(data.sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    return data;
  } catch {
    return null;
  }
}
