import Stripe from "stripe";
import { getBeat, LICENSE_COPY, PRICES } from "./_lib/catalog.js";
import { exclusivesEnabled } from "./_lib/config.js";
import { readJson, send, siteUrl } from "./_lib/http.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return send(res, 405, { error: "Method not allowed" });
  }

  const body = readJson(req);
  const origin = siteUrl(req);

  if (body.product !== "guide") {
    const beat = getBeat(body.beatId);
    const tier = body.tier === "exclusive" ? "exclusive" : body.tier === "lease" ? "lease" : null;
    if (!beat || !tier) {
      return send(res, 400, { error: exclusivesEnabled() ? "Choose a beat and a Lease or Exclusive license." : "Choose a beat and a Lease license." });
    }
    if (tier === "exclusive" && !exclusivesEnabled()) {
      return send(res, 400, { error: "Exclusive licenses are not available yet." });
    }
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return send(res, 503, { error: "Checkout is not configured. STRIPE_SECRET_KEY is missing." });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    let lineItems;
    let metadata;
    let successUrl;
    let cancelUrl = `${origin}/?canceled=true`;

    if (body.product === "guide") {
      lineItems = [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "The Discipline Blueprint",
              description: "Digital PDF guide.",
            },
            unit_amount: Math.round(PRICES.guide * 100),
          },
          quantity: 1,
        },
      ];
      metadata = { product: "guide" };
      successUrl = `${origin}/success?session_id={CHECKOUT_SESSION_ID}`;
      cancelUrl = `${origin}/fitness?canceled=true`;
    } else {
      const beat = getBeat(body.beatId);
      const tier = body.tier === "exclusive" ? "exclusive" : body.tier === "lease" ? "lease" : null;
      if (!beat || !tier) {
        return send(res, 400, { error: "Choose a beat and a Lease license." });
      }
      if (tier === "exclusive" && !exclusivesEnabled()) {
        return send(res, 400, { error: "Exclusive licenses are not available yet." });
      }

      const price = PRICES[tier];
      lineItems = [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `${beat.title} — ${tier.toUpperCase()} LICENSE`,
              description: LICENSE_COPY[tier],
            },
            unit_amount: Math.round(price * 100),
          },
          quantity: 1,
        },
      ];
      metadata = { beatId: beat.id, beatTitle: beat.title, tier };
      successUrl = `${origin}/success?session_id={CHECKOUT_SESSION_ID}`;
      cancelUrl = `${origin}/?canceled=true`;
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata,
      customer_creation: "if_required",
    });

    return send(res, 200, { url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    return send(res, 500, { error: "Could not start checkout. Please try again." });
  }
}
