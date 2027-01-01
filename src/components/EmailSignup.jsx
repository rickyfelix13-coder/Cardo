import { useState } from "react";

export default function EmailSignup({ compact = false }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [placeholder, setPlaceholder] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = await response.json();
      if (!response.ok) {
        setStatus("error");
        setMessage(data.error || "Could not sign up. Please try again.");
        return;
      }
      setStatus("ok");
      setDownloadUrl(data.downloadUrl);
      setPlaceholder(Boolean(data.placeholder));
      setMessage("You are on the list. Your free tagged beat is ready.");
    } catch {
      setStatus("error");
      setMessage("Could not sign up. Please try again.");
    }
  }

  return (
    <div className={compact ? "" : "signup"} id="free-beat">
      <h2>{compact ? "Free tagged beat" : "Get a free tagged beat"}</h2>
      <p className="muted">Enter your email and download a free tagged CardoESC beat.</p>
      {status !== "ok" ? (
        <form onSubmit={onSubmit}>
          <label htmlFor={compact ? "footer-email" : "hero-email"}>Email address</label>
          <input
            id={compact ? "footer-email" : "hero-email"}
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <input
            className="hp"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            aria-hidden="true"
          />
          <button className="btn btn-primary" type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Saving..." : "Get the free beat"}
          </button>
        </form>
      ) : (
        <div className="stack">
          <p className="notice ok">{message}</p>
          {placeholder && (
            <p className="notice">
              Placeholder file: the free tagged beat has not been uploaded yet. The download is a clearly marked stand-in until the real MP3 is added.
            </p>
          )}
          <a className="btn btn-primary" href={downloadUrl} download>
            Download free beat
          </a>
        </div>
      )}
      {status === "error" && <p className="notice error">{message}</p>}
    </div>
  );
}
