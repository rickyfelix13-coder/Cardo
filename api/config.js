import { exclusivesEnabled, freeBeatSignupEnabled } from "./_lib/config.js";
import { send } from "./_lib/http.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return send(res, 405, { error: "Method not allowed" });
  }

  return send(res, 200, {
    exclusivesEnabled: exclusivesEnabled(),
    freeBeatSignup: freeBeatSignupEnabled(),
  });
}
