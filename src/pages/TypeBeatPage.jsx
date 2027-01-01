import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getTypeBeat } from "../data/typeBeats";
import { setPageMeta } from "../lib/seo";

export default function TypeBeatPage() {
  const { slug } = useParams();
  const beat = getTypeBeat(slug);

  useEffect(() => {
    if (!beat) {
      setPageMeta({
        title: "Type beat not found | CardoESC",
        description: "That CardoESC type beat page could not be found.",
        path: `/type-beats/${slug}`,
      });
      return;
    }
    setPageMeta({
      title: beat.seoTitle,
      description: beat.seoDescription,
      path: `/type-beats/${beat.slug}`,
      image: `https://i.ytimg.com/vi/${beat.youtubeId}/hqdefault.jpg`,
    });
  }, [beat, slug]);

  if (!beat) {
    return (
      <div className="wrap page-hero">
        <h1>Beat not found</h1>
        <Link className="btn btn-secondary" to="/type-beats">Back to type beats</Link>
      </div>
    );
  }

  return (
    <div className="wrap">
      <section className="page-hero">
        <p className="eyebrow">{beat.artist} type beat</p>
        <h1>{beat.title}</h1>
        <p className="lede">{beat.description}</p>
        <p><strong>{beat.bpm} BPM</strong></p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={beat.leaseUrl} target="_blank" rel="noreferrer">
            Lease this beat
          </a>
          <a className="btn btn-secondary" href={beat.youtubeUrl} target="_blank" rel="noreferrer">
            Watch on YouTube
          </a>
        </div>
      </section>
      <section className="section">
        <div className="embed">
          <iframe
            src={`https://www.youtube.com/embed/${beat.youtubeId}`}
            title={`${beat.artist} type beat ${beat.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>
    </div>
  );
}
