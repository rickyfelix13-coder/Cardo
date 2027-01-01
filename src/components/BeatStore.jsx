import { BEATS, LICENSE } from "../data/beats";

export default function BeatStore({ playingId, onPlay, onBuy, exclusivesEnabled = false }) {
  return (
    <section className="section" id="beats">
      <p className="eyebrow">Beat store</p>
      <h2>10 beats ready to lease</h2>
      <p className="lede">
        Press play to preview. A lease is ${LICENSE.lease.price.toFixed(2)}.
        {exclusivesEnabled ? ` Exclusive is $${LICENSE.exclusive.price.toFixed(2)}.` : ""}
      </p>
      <div className="beat-list">
        {BEATS.map((beat) => {
          const playing = playingId === beat.id;
          return (
            <article className="beat-card" key={beat.id}>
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
                <p className="beat-meta">{beat.bpm} BPM · {beat.duration}</p>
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
