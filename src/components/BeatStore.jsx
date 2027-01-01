import { LICENSE } from "../data/beats";

export default function BeatStore({
  beats,
  playingId,
  onPlay,
  onBuy,
  exclusivesEnabled = false,
  eyebrow = "Beat store",
  title = "10 beats ready to lease",
  lede,
  sectionId = "beats",
  compact = false,
}) {
  return (
    <section className={`section ${compact ? "compact-store" : ""}`} id={sectionId}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="lede">
        {lede || (
          <>
            Press play to preview. A lease is ${LICENSE.lease.price.toFixed(2)}.
            {exclusivesEnabled ? ` Exclusive is $${LICENSE.exclusive.price.toFixed(2)}.` : ""}
          </>
        )}
      </p>
      <div className="beat-list">
        {beats.map((beat) => {
          const playing = playingId === beat.id;
          return (
            <article
              className={`beat-card ${beat.cover ? "has-cover" : ""}`}
              key={beat.id}
              style={beat.cover ? { "--cover": `url(${beat.cover})` } : undefined}
            >
              <button
                className="play-btn"
                type="button"
                aria-pressed={playing}
                aria-label={playing ? `Pause ${beat.title}` : `Play ${beat.title}`}
                onClick={() => onPlay(beat)}
              >
                {playing ? "❚❚" : "▶"}
              </button>
              <div>
                <h3 className="beat-title">{beat.title}</h3>
                <p className="beat-meta">
                  {beat.bpm} BPM
                  {beat.key ? ` · ${beat.key}` : ""}
                  {beat.mood ? ` · ${beat.mood}` : ""}
                  {beat.preview ? " · 60s preview" : ` · ${beat.duration}`}
                </p>
              </div>
              <div className="price-stack">
                <strong>Lease ${LICENSE.lease.price.toFixed(2)}</strong>
                {exclusivesEnabled ? <span className="muted">Exclusive ${LICENSE.exclusive.price.toFixed(2)}</span> : null}
              </div>
              <div className="row-actions">
                <button className="btn btn-primary" type="button" onClick={() => onBuy(beat)}>
                  Buy
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
