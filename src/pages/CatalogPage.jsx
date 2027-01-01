import { useEffect } from "react";
import { SITE } from "../data/site";
import { setPageMeta } from "../lib/seo";

export default function CatalogPage() {
  useEffect(() => {
    setPageMeta({
      title: "Full Catalog | CardoESC Beats on Traktrain",
      description:
        "Browse the full CardoESC catalog: 49+ MP3 leases on Traktrain. Play beats and buy licenses from the embedded store.",
      path: "/catalog",
    });
  }, []);

  return (
    <div className="wrap">
      <section className="page-hero">
        <p className="eyebrow">Traktrain</p>
        <h1>Full Catalog</h1>
        <p className="lede">
          49+ MP3 leases from CardoESC. Play and buy them in the store below, or open the Traktrain page if the player does not load.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={SITE.traktrain} target="_blank" rel="noreferrer">
            Open Traktrain store
          </a>
        </div>
      </section>
      <section className="section">
        <iframe
          className="catalog-frame"
          title="CardoESC Traktrain beat store"
          src={SITE.traktrainWidget}
          loading="lazy"
        />
      </section>
    </div>
  );
}
