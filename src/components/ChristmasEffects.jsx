import { useEffect, useState } from 'react';
import { Snowflake, Pause, Play } from 'lucide-react';

// Stable particle positions keep the decoration consistent across renders.
const flakes = Array.from({ length: 64 }, (_, index) => ({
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
    <div className={`santa-greeting ${enabled ? '' : 'festive-paused'} ${hidden ? 'festive-paused' : ''}`} aria-hidden="true">
      <svg className="santa-illustration" viewBox="0 0 120 144" fill="none">
        <ellipse cx="60" cy="137" rx="38" ry="5" fill="#000" opacity=".25" />
        <g className="santa-wave">
          <path d="M86 81Q103 77 105 59" stroke="#cf4b48" strokeWidth="15" strokeLinecap="round" />
          <path d="M104 61l3-8" stroke="#fff1d9" strokeWidth="12" strokeLinecap="round" />
          <path d="M107 52l-1-7m2 5 5-5" stroke="#d98c73" strokeWidth="8" strokeLinecap="round" />
        </g>
        <path d="M42 116v15m34-15v15" stroke="#532f30" strokeWidth="15" strokeLinecap="round" />
        <path d="M32 134h15m23 0h17" stroke="#252f2a" strokeWidth="10" strokeLinecap="round" />
        <path d="M38 74Q22 92 30 119Q60 132 91 119Q97 94 81 74Z" fill="#c64a48" />
        <path d="M60 83v40" stroke="#fff3df" strokeWidth="10" />
        <path d="M29 108q31 10 63 0" stroke="#303a31" strokeWidth="9" />
        <rect x="53" y="106" width="16" height="12" rx="2" stroke="#e9c685" strokeWidth="4" fill="#3a4034" />
        <path d="M31 89l-9 20" stroke="#d2554d" strokeWidth="14" strokeLinecap="round" />
        <circle cx="21" cy="112" r="7" fill="#f2c0a0" />
        <ellipse cx="60" cy="52" rx="30" ry="31" fill="#fff1dd" />
        <ellipse cx="60" cy="49" rx="23" ry="22" fill="#f2c0a0" />
        <path d="M35 34Q39 6 68 9Q88 9 92 28L80 26Q67 16 55 32Z" fill="#d3534e" />
        <circle cx="93" cy="28" r="9" fill="#fff6e6" />
        <path d="M35 33q24-8 49 0" stroke="#fff6e6" strokeWidth="12" strokeLinecap="round" />
        <circle cx="50" cy="47" r="2.5" fill="#30392f" />
        <circle cx="70" cy="47" r="2.5" fill="#30392f" />
        <ellipse cx="43" cy="55" rx="5" ry="3" fill="#df8c7e" opacity=".7" />
        <ellipse cx="77" cy="55" rx="5" ry="3" fill="#df8c7e" opacity=".7" />
        <path d="M35 54Q30 77 60 88Q91 76 85 54Q74 66 60 59Q46 66 35 54Z" fill="#fff6e6" />
        <path d="M53 64q7 8 14 0" stroke="#af5b52" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M59 55q-11-3-15 7 10 2 16-4 7 6 16 4-4-10-15-7" fill="#fffdf3" />
        <ellipse cx="60" cy="54" rx="6" ry="4.5" fill="#e9a88d" />
        <rect x="84" y="113" width="25" height="23" rx="3" fill="#7caa6a" />
        <path d="M96 113v23m-12-13h25" stroke="#f0cd88" strokeWidth="4" />
        <path d="M96 114q-17-13-13-4 2 5 13 4 16-13 13-4-2 5-13 4" stroke="#f0cd88" strokeWidth="2.5" />
      </svg>
      <div className="santa-message"><span>SEASON’S GREETINGS</span><strong>Merry Christmas<span>!</span></strong><small>Stay curious. Stay merry.</small></div>
    </div>
    <button className="snow-toggle" type="button" aria-pressed={enabled} aria-label={enabled ? 'Pause Christmas effects' : 'Start Christmas effects'} onClick={() => setEnabled(value => !value)}>
      <Snowflake size={15} /><span>Let it snow</span>{enabled ? <Pause size={12} /> : <Play size={12} />}
    </button>
  </>;
}
