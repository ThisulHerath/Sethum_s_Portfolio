import { useEffect, useState } from 'react';
import { Snowflake, Pause, Play } from 'lucide-react';

// Stable particle positions keep the decoration consistent across renders.
const flakes = Array.from({ length: 48 }, (_, index) => ({
  left: `${(index * 37.7) % 100}%`,
  size: `${2 + (index % 4)}px`,
  duration: `${13 + (index % 9) * 2}s`,
  delay: `${-(index * 3.7)}s`,
  drift: `${(index % 2 ? 1 : -1) * (20 + index % 55)}px`,
  opacity: 0.24 + (index % 5) * 0.12,
}));

export default function ChristmasEffects() {
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hidden, setHidden] = useState(() => document.hidden);

  useEffect(() => {
    const onVisibilityChange = () => setHidden(document.hidden);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = event => { if (event.matches) setEnabled(false); };
    document.addEventListener('visibilitychange', onVisibilityChange);
    media.addEventListener('change', onMotionChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      media.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <>
    <div className="christmas-lights" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => <span key={index} className={`christmas-bulb bulb-${index % 3}`} />)}
    </div>
    <div className={`christmas-snow ${enabled ? '' : 'snow-disabled'} ${hidden ? 'snow-paused' : ''}`} aria-hidden="true">
      {flakes.map((flake, index) => <span className="snowflake" key={index} style={{ left: flake.left, '--flake-size': flake.size, '--fall-duration': flake.duration, '--fall-delay': flake.delay, '--flake-drift': flake.drift, '--flake-opacity': flake.opacity }} />)}
    </div>
    <button className="snow-toggle" type="button" aria-pressed={enabled} aria-label={enabled ? 'Pause snowfall' : 'Start snowfall'} onClick={() => setEnabled(value => !value)}>
      <Snowflake size={15} /><span>Let it snow</span>{enabled ? <Pause size={12} /> : <Play size={12} />}
    </button>
  </>;
}
