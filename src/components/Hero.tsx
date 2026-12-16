"use client";

import { useEffect, useRef, useState } from "react";
import type { ParticleScene } from "./particles";

const SHAPES = ["Planet", "Galaxy", "Code"];

export function Hero({ children }: { children: React.ReactNode }) {
  const hero = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const scene = useRef<ParticleScene | null>(null);
  const [shape, setShape] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // Loaded after the text is on screen, so three.js never delays first paint.
    (async () => {
      try {
        const { createParticles } = await import("./particles");
        const family = getComputedStyle(document.body).fontFamily;
        await document.fonts.load(`600 250px ${family}`, "</>").catch(() => undefined);
        if (cancelled || !hero.current || !sky.current) return;
        scene.current = createParticles(sky.current, hero.current, family, setShape);
        setReady(true);
      } catch {
        // No WebGL: the page reads fine without the particles.
      }
    })();

    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <div className="hero" ref={hero}>
      <div className="sky" ref={sky} aria-hidden="true" />
      {children}
      {ready && (
        <div className="shapes" role="group" aria-label="Particle shape">
          {SHAPES.map((name, i) => (
            <button key={name} type="button" aria-pressed={shape === i} onClick={() => scene.current?.show(i)}>
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
