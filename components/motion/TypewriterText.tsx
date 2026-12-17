'use client';

import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  phrases: string[];
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  pauseMs?: number;
  className?: string;
}

export default function TypewriterText({
  phrases,
  typeSpeedMs = 38,
  deleteSpeedMs = 20,
  pauseMs = 2400,
  className = '',
}: TypewriterTextProps) {
  const safePhrases = phrases.length > 0 ? phrases : [''];
  const [text, setText] = useState(safePhrases[0]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer = 0;

    setText('');

    const step = () => {
      const current = safePhrases[phraseIdx];

      if (!deleting) {
        charIdx += 1;
        setText(current.slice(0, charIdx));
        setIsPaused(false);
        if (charIdx >= current.length) {
          if (safePhrases.length === 1) {
            setIsPaused(true);
            return;
          }
          setIsPaused(true);
          deleting = true;
          timer = window.setTimeout(step, pauseMs);
          return;
        }
        timer = window.setTimeout(step, typeSpeedMs);
      } else {
        charIdx -= 1;
        setText(current.slice(0, Math.max(0, charIdx)));
        setIsPaused(false);
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % safePhrases.length;
          timer = window.setTimeout(step, 320);
          return;
        }
        timer = window.setTimeout(step, deleteSpeedMs);
      }
    };

    timer = window.setTimeout(step, 260);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phrases.join('|'), typeSpeedMs, deleteSpeedMs, pauseMs]);

  return (
    <span className={`mm-typewriter ${className}`} data-home-animated="1" aria-label={safePhrases[0]}>
      <span>{text || '\u00A0'}</span>
      <span className={`mm-type-cursor${isPaused ? ' idle' : ''}`} aria-hidden="true" />
    </span>
  );
}
