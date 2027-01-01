import { useEffect } from "react";
import { Link } from "react-router-dom";
import { TYPE_BEATS } from "../data/typeBeats";
import { setPageMeta } from "../lib/seo";

export default function TypeBeatsPage() {
  useEffect(() => {
    setPageMeta({
      title: "Type Beats | CardoESC",
      description: "CardoESC type beats for Future, Pop Smoke, and Playboi Carti. Watch each beat and lease it on Traktrain.",
      path: "/type-beats",
    });
  }, []);

  return (
    <div className="wrap">
      <section className="page-hero">
        <p className="eyebrow">Type beats</p>
        <h1>New CardoESC type beats</h1>
        <p className="lede">Watch the video, check the BPM, then lease the beat.</p>
      </section>
      <section className="section card-grid">
        {TYPE_BEATS.map((beat) => (
          <article className="type-card" key={beat.slug}>
            <p className="eyebrow">{beat.artist} type beat</p>
            <h2>{beat.title}</h2>
            <p className="muted">{beat.bpm} BPM</p>
            <Link className="btn btn-primary" to={`/type-beats/${beat.slug}`}>View beat</Link>
          </article>
        ))}
      </section>
    </div>
  );
}
