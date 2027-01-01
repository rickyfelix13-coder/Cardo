import { useEffect, useRef } from "react";

export default function PlayerBar({ beat, playing, onToggle }) {
  const iframeRef = useRef(null);
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!beat || !window.SC) return undefined;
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
    const widget = widgetRef.current;
    if (!widget) return;
    if (playing) widget.play();
    else widget.pause();
  }, [playing]);

  if (!beat) return null;

  return (
    <div className="player-bar">
      <div className="wrap player-inner">
        <button className="play-btn" type="button" onClick={onToggle} aria-pressed={playing} aria-label={playing ? `Pause ${beat.title}` : `Play ${beat.title}`}>
          {playing ? "❚❚" : "▶"}
        </button>
        <div>
          <strong>{beat.title}</strong>
          <p className="beat-meta">{beat.bpm} BPM · preview</p>
        </div>
        <iframe
          ref={iframeRef}
          title={`${beat.title} preview`}
          allow="autoplay"
          src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(beat.soundcloud)}&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false`}
        />
      </div>
    </div>
  );
}
