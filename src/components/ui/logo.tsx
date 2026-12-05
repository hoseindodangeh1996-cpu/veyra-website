/** VEYRA wordmark: a V monogram built from two converging strokes + wordmark. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <path d="M4 5 L16 27 L28 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="miter" />
        <path d="M11 5 L16 14 L21 5" fill="none" stroke="var(--color-signal)" strokeWidth="3" />
      </svg>
      <span className="font-display text-[1.05rem] font-bold tracking-[0.22em]">VEYRA</span>
    </span>
  );
}
