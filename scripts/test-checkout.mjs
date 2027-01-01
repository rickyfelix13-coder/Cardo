import { getBeat, PRICES } from "../api/_lib/catalog.js";
import { signDownload, verifyDownload } from "../api/_lib/tokens.js";

process.env.DOWNLOAD_SECRET = "test-secret";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(getBeat("throw-it-in")?.title === "Throw It In", "known beat");
assert(getBeat("not-a-beat") === null, "unknown beat rejected");
assert(PRICES.lease === 29.99, "lease price");
assert(PRICES.exclusive === 149.99, "exclusive price");
assert(PRICES.guide === 14, "guide price");

const token = signDownload({ sessionId: "cs_test_123", file: "throw-it-in-lease.mp3", exp: Date.now() + 10000 });
assert(verifyDownload(token)?.file === "throw-it-in-lease.mp3", "download token verifies");
assert(verifyDownload("bad-token") === null, "bad token rejected");

console.log("checkout helpers ok");
