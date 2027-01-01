import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { setPageMeta } from "../lib/seo";

export default function SuccessPage() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setPageMeta({
      title: "Order status | CardoESC",
      description: "Check your CardoESC order and download your files.",
      path: "/success",
    });
  }, []);

  useEffect(() => {
    if (!sessionId) {
      setError("This page needs a completed checkout session.");
      return;
    }
    fetch(`/api/order?session_id=${encodeURIComponent(sessionId)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not verify this order.");
        setOrder(data);
      })
      .catch((err) => setError(err.message));
  }, [sessionId]);

  return (
    <div className="wrap page-hero">
      <p className="eyebrow">Checkout</p>
      <h1>{order ? "Payment received" : "Checking your order"}</h1>
      {error && <p className="notice error">{error}</p>}
      {order && (
        <div className="panel stack">
          <p>
            {order.title}
            {order.tier ? ` · ${order.tier}` : ""} is paid
            {order.email ? ` for ${order.email}` : ""}.
          </p>
          {order.filesReady && order.downloadUrl ? (
            <a className="btn btn-primary" href={order.downloadUrl}>Download your file</a>
          ) : (
            <p className="notice">
              Your payment went through. The download file for this order is not on the server yet, so it cannot be emailed or downloaded automatically. Keep your Stripe receipt. The producer still needs to upload the beat files and connect delivery email.
            </p>
          )}
        </div>
      )}
      <p><Link to="/">Back to the beat store</Link></p>
    </div>
  );
}
