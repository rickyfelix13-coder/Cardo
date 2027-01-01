export async function sendEmail({ to, subject, text }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.DELIVERY_FROM_EMAIL;
  if (!apiKey || !from || !to) {
    return { sent: false, reason: "Email delivery is not configured." };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error("Resend error:", detail);
    return { sent: false, reason: "Email provider rejected the message." };
  }

  return { sent: true };
}

export async function subscribeEmail(email) {
  const provider = (process.env.EMAIL_PROVIDER || "").toLowerCase();

  if (provider === "buttondown") {
    const key = process.env.BUTTONDOWN_API_KEY;
    if (!key) return { ok: false, status: 503, error: "Buttondown is not configured." };
    const response = await fetch("https://api.buttondown.email/v1/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Token ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });
    if (response.ok || response.status === 400) {
      // 400 often means the address is already subscribed.
      return { ok: true };
    }
    return { ok: false, status: 502, error: "Could not save that email." };
  }

  if (provider === "mailchimp") {
    const key = process.env.MAILCHIMP_API_KEY;
    const list = process.env.MAILCHIMP_AUDIENCE_ID;
    const server = process.env.MAILCHIMP_SERVER_PREFIX;
    if (!key || !list || !server) {
      return { ok: false, status: 503, error: "Mailchimp is not configured." };
    }
    const response = await fetch(`https://${server}.api.mailchimp.com/3.0/lists/${list}/members`, {
      method: "POST",
      headers: {
        Authorization: `apikey ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email_address: email, status: "subscribed" }),
    });
    if (response.ok || response.status === 400) return { ok: true };
    return { ok: false, status: 502, error: "Could not save that email." };
  }

  if (provider === "webhook") {
    const url = process.env.SUBSCRIBE_WEBHOOK_URL;
    if (!url) return { ok: false, status: 503, error: "Signup webhook is not configured." };
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "cardoesc.com" }),
    });
    if (!response.ok) return { ok: false, status: 502, error: "Could not save that email." };
    return { ok: true };
  }

  return {
    ok: false,
    status: 503,
    error: "Email signup is not connected yet. The store owner still needs to set EMAIL_PROVIDER.",
  };
}
