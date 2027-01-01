import { useState } from "react";
import { LICENSE } from "../data/beats";

export default function CheckoutModal({ beat, onClose, exclusivesEnabled = false }) {
  const [tier, setTier] = useState("lease");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const options = exclusivesEnabled ? Object.values(LICENSE) : [LICENSE.lease];
  const selected = LICENSE[tier] || LICENSE.lease;

  async function pay() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ beatId: beat.id, tier }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error || "Checkout could not start. Please try again.");
    } catch {
      setError("Checkout could not start. Please try again.");
    }
    setLoading(false);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="eyebrow">License</p>
        <h2 id="checkout-title">{beat.title}</h2>
        <p className="muted">
          {exclusivesEnabled
            ? "Choose Lease or Exclusive, then pay securely with Stripe."
            : "Lease this beat, then pay securely with Stripe."}
        </p>
        <div className={`license-grid ${exclusivesEnabled ? "" : "single"}`}>
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`choice ${tier === option.id ? "selected" : ""}`}
              onClick={() => setTier(option.id)}
              aria-pressed={tier === option.id}
            >
              <h3>{option.label}</h3>
              <strong>${option.price.toFixed(2)}</strong>
              <p className="muted">{option.summary}</p>
              <ul>
                {option.perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
            </button>
          ))}
        </div>
        {error && <p className="notice error">{error}</p>}
        <div className="hero-actions">
          <button className="btn btn-primary" type="button" onClick={pay} disabled={loading}>
            {loading ? "Opening checkout..." : `Pay $${selected.price.toFixed(2)} for ${selected.label}`}
          </button>
          <button className="btn btn-secondary" type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
