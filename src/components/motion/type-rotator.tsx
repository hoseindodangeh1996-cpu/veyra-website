"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 85;
const DELETE_MS = 45;
const HOLD_MS = 2200;
const GAP_MS = 350;

/**
 * Typewriter word: shows words[0], then deletes it letter by letter and types
 * the next word, looping. Blinking caret in the accent colour.
 * Server render = the full first word (good for SEO and no-JS); motion only
 * starts when the user allows it. Decorative: the parent h1 carries the real text.
 */
export function TypeRotator({ words, className = "" }: { words: string[]; className?: string }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ok = words.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setActive(ok), 0);
    return () => window.clearTimeout(id);
  }, [words.length]);

  useEffect(() => {
    if (!active) return;
    const target = Array.from(words[wordIndex]);
    const current = Array.from(text);
    let delay = deleting ? DELETE_MS : TYPE_MS;
    let step: () => void;

    if (!deleting && current.length === target.length) {
      // fully typed: hold, then start deleting
      delay = HOLD_MS;
      step = () => setDeleting(true);
    } else if (deleting && current.length === 0) {
      // fully deleted: move to the next word
      delay = GAP_MS;
      step = () => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      };
    } else if (deleting) {
      step = () => setText(current.slice(0, -1).join(""));
    } else {
      step = () => setText(target.slice(0, current.length + 1).join(""));
    }

    const id = window.setTimeout(step, delay);
    return () => window.clearTimeout(id);
  }, [active, text, deleting, wordIndex, words]);

  return (
    <span className={`inline-flex items-baseline ${className}`} aria-hidden>
      <span className="accent whitespace-pre">{text || "​"}</span>
      {active && <span className="type-caret ms-[0.04em] inline-block h-[0.82em] w-[0.06em] translate-y-[0.1em] bg-signal" />}
    </span>
  );
}
