"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const rotatingPhrases = [
  "that scales.",
  "for your business.",
  "for your product.",
  "for your AI tools.",
  "for mobile apps.",
];

const mosaicTiles = Array.from({ length: 48 }, (_, index) => ({
  delay: (index * 17) % 48,
  shade: [0.72, 0.86, 1][(index * 7) % 3],
}));

const ROTATION_INTERVAL = 2_800;
const ROLL_DURATION = 620;
const CHARACTER_STAGGER = 22;

function CharacterRoll({ text, direction }: { text: string; direction: "in" | "out" }) {
  return (
    <span className={`hero-rotator-word hero-rotator-word-${direction}`}>
      {Array.from(text).map((character, index) => (
        <span
          className="hero-rotator-character"
          key={`${index}-${character}`}
          style={{ "--character-delay": `${index * CHARACTER_STAGGER}ms` } as CSSProperties}
        >
          {character}
        </span>
      ))}
    </span>
  );
}

export default function HeroKineticHeadline() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [transition, setTransition] = useState<{ from: string; to: string } | null>(null);
  const [paused, setPaused] = useState(false);
  const currentIndexRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;

    let currentIndex = currentIndexRef.current;
    let rollTimeout: number | undefined;

    const interval = window.setInterval(() => {
      const nextIndex = (currentIndex + 1) % rotatingPhrases.length;
      const from = rotatingPhrases[currentIndex];
      const to = rotatingPhrases[nextIndex];
      currentIndex = nextIndex;
      currentIndexRef.current = nextIndex;

      setPhraseIndex(nextIndex);
      setTransition({ from, to });
      if (rollTimeout !== undefined) window.clearTimeout(rollTimeout);

      const longestPhrase = Math.max(from.length, to.length);
      rollTimeout = window.setTimeout(() => {
        setPhraseIndex(nextIndex);
        setTransition(null);
      }, ROLL_DURATION + Math.max(0, longestPhrase - 1) * CHARACTER_STAGGER + 50);
    }, ROTATION_INTERVAL);

    return () => {
      window.clearInterval(interval);
      if (rollTimeout !== undefined) window.clearTimeout(rollTimeout);
    };
  }, [prefersReducedMotion, paused]);

  const currentPhrase = prefersReducedMotion ? rotatingPhrases[0] : rotatingPhrases[phraseIndex];
  const activeTransition = prefersReducedMotion ? null : transition;

  return (
    <div className="hero-headline-wrap">
    <h1 className="hero-kinetic-heading" aria-label={`We build software ${currentPhrase}`}>
      <span className="hero-kinetic-heading-top">
        We build{" "}
        <mark className="hero-mosaic-highlight">
          <span className="hero-mosaic-tiles" aria-hidden="true">
            {mosaicTiles.map((tile, index) => (
              <i
                key={index}
                style={{
                  "--tile-delay": `${tile.delay * 12 + 150}ms`,
                  "--tile-shade": tile.shade,
                } as CSSProperties}
              />
            ))}
          </span>
          <span className="hero-mosaic-text">software</span>
        </mark>
      </span>
      <span className="hero-kinetic-heading-bottom" aria-hidden="true">
        <span className="hero-rotator-wrap">
          <span className="hero-rotator-window">
            {activeTransition ? (
              <>
                <CharacterRoll text={activeTransition.from} direction="out" />
                <CharacterRoll text={activeTransition.to} direction="in" />
              </>
            ) : (
              <span className="hero-rotator-word">{currentPhrase}</span>
            )}
          </span>
        </span>
      </span>
    </h1>
    {!prefersReducedMotion && (
      <button type="button" className="hero-motion-toggle" onClick={() => { setPaused((value) => !value); setTransition(null); }} aria-pressed={paused}>
        {paused ? "Resume headline motion" : "Pause headline motion"}
      </button>
    )}
    </div>
  );
}
