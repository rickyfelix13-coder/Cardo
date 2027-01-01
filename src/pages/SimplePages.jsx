import { useEffect, useState } from "react";
import { setPageMeta } from "../lib/seo";

export function MusicPage() {
  useEffect(() => {
    setPageMeta({
      title: "Music | CardoESC",
      description: "CardoESC music and releases. New beats and videos are posted on YouTube.",
      path: "/music",
    });
  }, []);

  return (
    <div className="wrap page-hero">
      <p className="eyebrow">Music</p>
      <h1>Releases</h1>
      <p className="lede">
        New instrumentals and type beats are posted on the CardoESC YouTube channel. This page no longer uses placeholder players.
      </p>
      <a className="btn btn-primary" href="https://www.youtube.com/channel/UCiTg1TUTZ6G9PZaHD-uLxEw" target="_blank" rel="noreferrer">
        Open YouTube
      </a>
    </div>
  );
}

export function JournalPage() {
  useEffect(() => {
    setPageMeta({
      title: "Journal | CardoESC",
      description: "Notes from CardoESC on beats, the site, and the work behind the music.",
      path: "/journal",
    });
  }, []);

  const posts = [
    {
      date: "May 4, 2026",
      title: "The site is live. The beats are ready.",
      body: "Blue Work, Goonies, I Know, Need You, and Throw It In went up with the first version of the store.",
    },
    {
      date: "April 14, 2026",
      title: "New era, same discipline.",
      body: "The sound is more intentional now. Less noise, more weight.",
    },
  ];

  return (
    <div className="wrap">
      <section className="page-hero">
        <p className="eyebrow">Journal</p>
        <h1>Notes</h1>
      </section>
      <section className="section stack">
        {posts.map((post) => (
          <article className="info-card" key={post.title}>
            <p className="muted">{post.date}</p>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export function FitnessPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setPageMeta({
      title: "The Discipline Blueprint | CardoESC",
      description: "A $14 PDF guide from Ricardo Felix on the system he used to lose 150 pounds.",
      path: "/fitness",
    });
  }, []);

  async function buy() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: "guide" }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error || "Checkout could not start.");
    } catch {
      setError("Checkout could not start.");
    }
    setLoading(false);
  }

  return (
    <div className="wrap page-hero">
      <p className="eyebrow">Guide</p>
      <h1>The Discipline Blueprint</h1>
      <p className="lede">
        A personal write-up of the food, training, and consistency system behind a 150 lb loss. $14. This is general information, not medical advice.
      </p>
      {error && <p className="notice error">{error}</p>}
      <button className="btn btn-primary" type="button" onClick={buy} disabled={loading}>
        {loading ? "Opening checkout..." : "Buy the guide · $14"}
      </button>
    </div>
  );
}
