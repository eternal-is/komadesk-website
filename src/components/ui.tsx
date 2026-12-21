import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import type { Tone } from "../data";

/* ------------------------------------------------------------------ */
/* Scroll reveal wrapper                                               */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
  dir,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  dir?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--rv-delay": `${delay}ms` } as React.CSSProperties}
      className={cn(
        "reveal",
        dir === "left" && "reveal-left",
        dir === "right" && "reveal-right",
        on && "on",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */

export function SectionHead({
  no,
  title,
  jp,
  sub,
  dark,
}: {
  no: string;
  title: ReactNode;
  jp: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <div className="flex items-center gap-4">
          <span
            className={cn(
              "font-jp text-sm tracking-[0.3em] px-2.5 py-1 border-2",
              dark ? "border-verm text-verm" : "border-ink bg-verm text-paper"
            )}
          >
            {no}
          </span>
          <span
            className={cn(
              "font-jp text-sm tracking-[0.35em]",
              dark ? "text-paper/50" : "text-tone"
            )}
          >
            {jp}
          </span>
          <span
            className={cn("h-[3px] flex-1", dark ? "bg-paper/15" : "bg-ink/15")}
          />
        </div>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className={cn(
            "mt-5 font-disp uppercase leading-[0.92] tracking-tight text-[13vw] sm:text-5xl md:text-7xl",
            dark ? "text-paper" : "text-ink"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={170}>
          <p
            className={cn(
              "mt-5 max-w-xl text-base md:text-lg leading-relaxed",
              dark ? "text-paper/60" : "text-ink/70"
            )}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Copy button                                                         */
/* ------------------------------------------------------------------ */

export function CopyBtn({
  text,
  dark,
  className,
}: {
  text: string;
  dark?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      onClick={copy}
      aria-label="Copy to clipboard"
      className={cn(
        "shrink-0 inline-flex items-center gap-1.5 border-2 px-2.5 py-1 font-jp text-[11px] tracking-widest transition-all duration-150 select-none",
        dark
          ? "border-paper/30 text-paper/70 hover:border-verm hover:text-verm"
          : "border-ink/30 text-ink/70 hover:border-verm hover:text-verm",
        copied && "border-verm bg-verm text-paper hover:text-paper",
        className
      )}
    >
      {copied ? (
        <>
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
            <path d="M2 6.5 4.5 9 10 3" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          COPIED
        </>
      ) : (
        <>
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
            <rect x="1.5" y="1.5" width="7" height="7" stroke="currentColor" strokeWidth="1.6" />
            <path d="M4 10.5h6.5V4" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          COPY
        </>
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Hanko seal logo                                                     */
/* ------------------------------------------------------------------ */

export function Seal({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-grid place-items-center bg-verm text-paper font-jp shadow-hard-sm shrink-0",
        className
      )}
      style={{ width: size, height: size, fontSize: size * 0.52 }}
      aria-hidden
    >
      コマ
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Manga burst sticker                                                 */
/* ------------------------------------------------------------------ */

const BURST_POINTS =
  "118,60 104.4,71.9 110.2,89 92.5,92.5 89,110.2 71.9,104.4 60,118 48.1,104.4 31,110.2 27.5,92.5 9.8,89 15.6,71.9 2,60 15.6,48.1 9.8,31 27.5,27.5 31,9.8 48.1,15.6 60,2 71.9,15.6 89,9.8 92.5,27.5 110.2,31 104.4,48.1";

export function Burst({
  text,
  sub,
  className,
  rot = -8,
}: {
  text: string;
  sub?: string;
  className?: string;
  rot?: number;
}) {
  return (
    <div className={cn("relative inline-block", className)} style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[3px_3px_0_rgba(26,23,18,0.9)]">
        <polygon points={BURST_POINTS} fill="var(--color-verm)" stroke="var(--color-ink)" strokeWidth="2.5" />
      </svg>
      <div className="absolute inset-0 grid place-items-center -rotate-6">
        <div className="text-center leading-none">
          <div className="font-jp text-paper" style={{ fontSize: "1.45em" }}>
            {text}
          </div>
          {sub && (
            <div className="font-jp text-paper/85 mt-0.5" style={{ fontSize: "0.6em" }}>
              {sub}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Duotone manga cover                                                 */
/* ------------------------------------------------------------------ */

const TONE_BG: Record<Tone, string | null> = {
  none: null,
  red: "#e23c12",
  cyan: "#187d8a",
  sepia: "#b9883e",
};

export function DuoCover({
  img,
  tone,
  alt,
  className,
  imgClassName,
}: {
  img: string;
  tone: Tone;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const bg = TONE_BG[tone];
  return (
    <div className={cn("relative overflow-hidden", className)} style={bg ? { backgroundColor: bg } : undefined}>
      <img
        src={img}
        alt={alt}
        loading="lazy"
        className={cn("h-full w-full object-cover", imgClassName)}
        style={
          bg
            ? { filter: "grayscale(1) contrast(1.15) brightness(1.05)", mixBlendMode: "multiply" }
            : undefined
        }
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Keycap                                                              */
/* ------------------------------------------------------------------ */

export function Keycap({
  children,
  pressed,
  dark,
  className,
}: {
  children: ReactNode;
  pressed?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <kbd
      className={cn(
        "inline-flex min-w-[2.1rem] items-center justify-center border-2 px-2 py-1 font-jp text-sm transition-all duration-100",
        dark
          ? "border-paper/40 bg-night-2 text-paper shadow-[3px_3px_0_0_rgba(242,238,227,0.25)]"
          : "border-ink bg-paper text-ink shadow-hard-sm",
        pressed && "!bg-verm !text-paper !border-verm translate-y-[2px] shadow-none",
        className
      )}
    >
      {children}
    </kbd>
  );
}
