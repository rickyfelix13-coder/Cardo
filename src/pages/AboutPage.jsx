import { useEffect } from "react";
import { SITE } from "../data/site";
import { setPageMeta } from "../lib/seo";

export default function AboutPage() {
  useEffect(() => {
    setPageMeta({
      title: "About CardoESC | Ricardo Felix",
      description: "CardoESC is the producer name of Ricardo Felix. Beats, type beats, and licenses.",
      path: "/about",
    });
  }, []);

  return (
    <div className="wrap page-hero">
      <p className="eyebrow">About</p>
      <h1>CardoESC</h1>
      <p className="lede">
        CardoESC is {SITE.legalName}, a producer making trap, drill, and type beats. This site sells featured beats and earlier releases as MP3 leases. The wider MP3 catalog is on Traktrain, and new beats go up on YouTube.
      </p>
      <div className="hero-actions">
        <a className="btn btn-primary" href={SITE.traktrain} target="_blank" rel="noreferrer">Traktrain</a>
        <a className="btn btn-secondary" href={SITE.youtube} target="_blank" rel="noreferrer">YouTube</a>
      </div>
    </div>
  );
}
