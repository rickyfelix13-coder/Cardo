import Stripe from "stripe";
import { beatFileName } from "./_lib/catalog.js";
import { sendEmail } from "./_lib/email.js";
import { beatFileReady, guideFileReady } from "./_lib/files.js";
import { siteUrl } from "./_lib/http.js";
import { signDownload } from "./_lib/tokens.js";

export const config = {
  api: { bodyParser: false },
};

async function readRawBody(req) {
  if (typeof req.body === "string") return req.body;
  if (Buffer.isBuffer(req.body)) return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    res.status(503).json({ error: "Webhook is not configured." });
    return;
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const signature = req.headers["stripe-signature"];

  let event;
  try {
    const raw = await readRawBody(req);
    event = stripe.webhooks.constructEvent(raw, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature error:", err.message);
    res.status(400).json({ error: "Invalid webhook signature." });
    return;
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    if (session.payment_status === "paid") {
      await deliverOrder(session, req);
    }
  }

  res.status(200).json({ received: true });
}

async function deliverOrder(session, req) {
  const email = session.customer_details?.email || session.customer_email;
  const origin = siteUrl(req);
  const exp = Date.now() + 1000 * 60 * 60 * 72;
  const product = session.metadata?.product;

  let ready = false;
  let file = null;
  let title = "your order";

  if (product === "guide") {
    ready = await guideFileReady();
    file = "guide";
    title = "The Discipline Blueprint";
  } else if (session.metadata?.beatId && session.metadata?.tier) {
    ready = await beatFileReady(session.metadata.beatId, session.metadata.tier);
    file = beatFileName(session.metadata.beatId, session.metadata.tier);
    title = `${session.metadata.beatTitle || "Beat"} (${session.metadata.tier})`;
  }

  if (!ready) {
    if (process.env.OWNER_EMAIL) {
      await sendEmail({
        to: process.env.OWNER_EMAIL,
        subject: `Paid order needs files: ${title}`,
        text: `A paid order came in for ${title}. Buyer email: ${email || "unknown"}. Session: ${session.id}. Upload the file and send it to the buyer.`,
      });
    }
    return;
  }

  if (!email) return;

  const token = signDownload({ sessionId: session.id, file, exp });
  if (!token) return;

  const sent = await sendEmail({
    to: email,
    subject: `Your CardoESC download: ${title}`,
    text: `Thanks for your order.\n\nDownload ${title}:\n${origin}/api/download?token=${encodeURIComponent(token)}\n\nThis link expires in 72 hours. You can also open ${origin}/success?session_id=${session.id}\n`,
  });

  if (!sent.sent && process.env.OWNER_EMAIL) {
    await sendEmail({
      to: process.env.OWNER_EMAIL,
      subject: `Paid order email failed: ${title}`,
      text: `The download email for ${title} did not send. Buyer email: ${email}. Session: ${session.id}.`,
    });
  }
}
