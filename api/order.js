import Stripe from "stripe";
import { beatFileName } from "./_lib/catalog.js";
import { beatFileReady, emailConfigured, guideFileReady } from "./_lib/files.js";
import { send } from "./_lib/http.js";
import { signDownload } from "./_lib/tokens.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return send(res, 405, { error: "Method not allowed" });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return send(res, 503, { error: "Order lookup is not configured." });
  }

  const sessionId = req.query?.session_id;
  if (!sessionId || typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
    return send(res, 400, { error: "Missing checkout session." });
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return send(res, 402, { error: "This order is not paid yet." });
    }

    const email = session.customer_details?.email || session.customer_email || null;
    const exp = Date.now() + 1000 * 60 * 60 * 24;
    const product = session.metadata?.product;
    const canEmail = emailConfigured();

    if (product === "guide") {
      const ready = await guideFileReady();
      const token = ready ? signDownload({ sessionId, file: "guide", exp }) : null;
      return send(res, 200, {
        paid: true,
        product: "guide",
        title: "The Discipline Blueprint",
        email,
        filesReady: ready,
        downloadUrl: token ? `/api/download?token=${encodeURIComponent(token)}` : null,
        emailConfigured: canEmail,
        deliveryQueued: Boolean(ready && canEmail && email),
      });
    }

    const beatId = session.metadata?.beatId;
    const tier = session.metadata?.tier;
    const title = session.metadata?.beatTitle || "Beat";
    if (!beatId || (tier !== "lease" && tier !== "exclusive")) {
      return send(res, 400, { error: "This checkout session is missing license details." });
    }

    const ready = await beatFileReady(beatId, tier);
    const token = ready ? signDownload({ sessionId, file: beatFileName(beatId, tier), exp }) : null;

    return send(res, 200, {
      paid: true,
      product: "beat",
      beatId,
      title,
      tier,
      email,
      filesReady: ready,
      downloadUrl: token ? `/api/download?token=${encodeURIComponent(token)}` : null,
      emailConfigured: canEmail,
      deliveryQueued: Boolean(ready && canEmail && email),
    });
  } catch (err) {
    console.error("Order lookup error:", err);
    return send(res, 500, { error: "Could not verify this order." });
  }
}
