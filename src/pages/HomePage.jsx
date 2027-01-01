import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BeatStore from "../components/BeatStore";
import CheckoutModal from "../components/CheckoutModal";
import EmailSignup from "../components/EmailSignup";
import PlayerBar from "../components/PlayerBar";
import { FEATURED_BEATS, MORE_BEATS, getStoreBeat } from "../data/beats";
import { SITE } from "../data/site";
import { TYPE_BEATS } from "../data/typeBeats";
import { useStoreConfig } from "../lib/config";
import { setPageMeta } from "../lib/seo";

export default function HomePage() {
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [checkout, setCheckout] = useState(null);
  const config = useStoreConfig();

  useEffect(() => {
    setPageMeta({
      title: "CardoESC Beats | Lease Trap and Type Beats",
      description:
        "CardoESC beat store. Preview the newest beats and lease for $29.99. Full catalog on Traktrain.",
      path: "/",
    });
  }, []);

  useEffect(() => {
    const leaseId = new URLSearchParams(window.location.search).get("lease");
    const beat = leaseId ? getStoreBeat(leaseId) : null;
    if (beat) setCheckout(beat);
  }, []);

  function handlePlay(beat) {
    if (current?.id === beat.id) {
      setPlaying((value) => !value);
      return;
    }
    setCurrent(beat);
    setPlaying(true);
  }

  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow">Producer · {SITE.legalName}</p>
        <h1>CardoESC beats, ready to record.</h1>
        <p className="lede">
          Preview a beat, then lease it for $29.99. The full MP3 catalog lives on Traktrain.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#beats">Browse beats</a>
          <Link className="btn btn-secondary" to="/catalog">Full Catalog</Link>
        </div>
      </section>

      <div className="wrap">
        <BeatStore
          beats={FEATURED_BEATS}
          playingId={playing ? current?.id : null}
          onPlay={handlePlay}
          onBuy={setCheckout}
          exclusivesEnabled={config.exclusivesEnabled}
          title="New beats ready to lease"
        />

        <BeatStore
          beats={MORE_BEATS}
          playingId={playing ? current?.id : null}
          onPlay={handlePlay}
          onBuy={setCheckout}
          exclusivesEnabled={config.exclusivesEnabled}
          eyebrow="Earlier releases"
          title="More Beats"
          lede="The previous store beats are still available to lease."
          sectionId="more-beats"
          compact
        />

        <section className="section">
          <p className="eyebrow">Full catalog</p>
          <h2>Full Catalog</h2>
          <p className="lede">
            49+ MP3 leases are listed on the CardoESC Traktrain store. The beats above can be leased here.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/catalog">Open Full Catalog</Link>
            <a className="btn btn-secondary" href={SITE.traktrain} target="_blank" rel="noreferrer">
              Go to Traktrain
            </a>
          </div>
        </section>

        <section className="section">
          <p className="eyebrow">YouTube</p>
          <h2>Type beats</h2>
          <div className="card-grid">
            {TYPE_BEATS.map((beat) => (
              <article className="type-card" key={beat.slug}>
                <p className="eyebrow">{beat.artist} type beat</p>
                <h3>{beat.title}</h3>
                <p className="muted">{beat.bpm} BPM</p>
                <Link className="btn btn-secondary" to={`/type-beats/${beat.slug}`}>Open page</Link>
              </article>
            ))}
          </div>
        </section>

        {config.freeBeatSignup ? (
          <section className="section">
            <EmailSignup />
          </section>
        ) : null}
      </div>

      <PlayerBar
        beat={current}
        playing={playing}
        onToggle={() => setPlaying((value) => !value)}
      />
      {checkout && (
        <CheckoutModal
          beat={checkout}
          exclusivesEnabled={config.exclusivesEnabled}
          onClose={() => setCheckout(null)}
        />
      )}
    </>
  );
}
