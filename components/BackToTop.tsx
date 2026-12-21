"use client";

export function BackToTop({ label, text }: { label: string; text: string }) {
  return (
    <button
      className="top-btn"
      type="button"
      aria-label={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      {text}
    </button>
  );
}
