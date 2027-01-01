import { useEffect, useRef } from "react";

export default function PlayerBar({ beat, playing, onToggle }) {
  const iframeRef = useRef(null);
  const widgetRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!beat?.preview || !audio) return undefined;
    if (audio.getAttribute("src") !== beat.preview) {
      audio.src = beat.preview;
    }
    if (playing) audio.play().catch(() => {});
    else audio.pause();
    return undefined;
  }, [beat, playing]);

  useEffect(() => {
    if (!beat?.soundcloud || !window.SC) return undefined;
    const iframe = iframeRef.current;
    if (!iframe) return undefined;

    const widget = window.SC.Widget(iframe);
    widgetRef.current = widget;
    widget.load(beat.soundcloud, {
      auto_play: playing,
      show_artwork: false,
      buying: false,
      sharing: false,
      download: false,
    });

    return undefined;
  }, [beat]);

  useEffect(() => {
    if (beat?.preview) return;
    const widget = widgetRef.current;
    if (!widget) return;
    if (playing) widget.play();
    else widget.pause();
  }, [beat, playing]);

  if (!beat) return null;

  return (
    <div className="player-bar">
      <div className="wrap player-inner">
        <button className="play-btn" type="button" onClick={onToggle} aria-pressed={playing} aria-label={playing ? `Pause ${beat.title}` : `Play ${beat.title}`}>
          {playing ? "❚❚" : "▶"}
        </button>
        {beat.cover ? (
          <span className="player-cover" style={{ backgroundImage: `url(${beat.cover})` }} aria-hidden="true" />
        ) : null}
        <div>
          <strong>{beat.title}</strong>
          <p className="beat-meta">{beat.bpm} BPM · preview</p>
        </div>
        {beat.preview ? (
          <audio ref={audioRef} preload="none" />
        ) : (
          <iframe
            ref={iframeRef}
            title={`${beat.title} preview`}
            allow="autoplay"
            src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(beat.soundcloud)}&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false`}
          />
        )}
      </div>
    </div>
  );
}
