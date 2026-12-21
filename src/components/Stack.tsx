import { useEffect, useRef, useState } from "react";
import { STACK } from "../data";
import { CopyBtn, Reveal, SectionHead } from "./ui";

const ICONS: Record<string, React.ReactNode> = {
  "eframe / egui": (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden>
      <rect x="2.5" y="6.5" width="17" height="13" stroke="currentColor" strokeWidth="2.4" />
      <path d="M2.5 10.5h17" stroke="currentColor" strokeWidth="2.4" />
      <rect x="11.5" y="13.5" width="16" height="12" fill="var(--color-paper)" stroke="currentColor" strokeWidth="2.4" />
      <path d="M14.5 18.5h6M14.5 21.5h9" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  Tokio: (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden>
      <path d="M16.5 2.5 7 17h6l-2.5 10.5L21 12.5h-6l1.5-10Z" fill="var(--color-verm)" stroke="currentColor" strokeWidth="2" />
      <path d="M3 8c2-2.5 5-4 8-4.5M27 22c-2 2.5-5 4-8 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
  "reqwest + rustls": (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden>
      <circle cx="15" cy="15" r="12" stroke="currentColor" strokeWidth="2.4" />
      <path d="M3 15h24M15 3c4 3.5 4 20.5 0 24-4-3.5-4-20.5 0-24Z" stroke="currentColor" strokeWidth="2" />
      <path d="m20 8 4 4-4 4" stroke="var(--color-verm)" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  ),
  "rusqlite (bundled SQLite)": (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden>
      <ellipse cx="15" cy="6.5" rx="11" ry="4" stroke="currentColor" strokeWidth="2.4" />
      <path d="M4 6.5v17c0 2.2 4.9 4 11 4s11-1.8 11-4v-17" stroke="currentColor" strokeWidth="2.4" />
      <path d="M4 15c0 2.2 4.9 4 11 4s11-1.8 11-4" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="22" cy="22" r="3" fill="var(--color-verm)" />
    </svg>
  ),
};

const TERM_LINES: { text: string; cls: string }[] = [
  { text: "$ cargo run --release -p komadesk-desktop -- --smoke-test", cls: "text-paper" },
  { text: "   Compiling komadesk-desktop v0.4.0", cls: "text-paper/50" },
  { text: "    Finished `release` profile [optimized] in 42.13s", cls: "text-paper/50" },
  { text: "[komadesk] sqlite .......... ok · komadesk.db (2.4 MB)", cls: "text-paper/80" },
  { text: "[komadesk] scrape mangakatana .. ok · 214 ms · 20 titles", cls: "text-paper/80" },
  { text: "[komadesk] scrape mangageko .... ok · 187 ms · 20 titles", cls: "text-paper/80" },
  { text: "[komadesk] mangahub graphql .... ok · catalog 18,442 titles", cls: "text-paper/80" },
  { text: "[komadesk] cover decode ........ ok · embedded ink asset", cls: "text-paper/80" },
  { text: "[komadesk] SMOKE TEST PASSED — 準備完了。読んでください。", cls: "text-verm" },
];

function TypeTerm() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const current = TERM_LINES[line];
    if (!current) {
      timer.current = window.setTimeout(() => {
        setLine(0);
        setChars(0);
      }, 4200);
      return;
    }
    if (chars < current.text.length) {
      timer.current = window.setTimeout(() => setChars((c) => c + 1), current.text.startsWith("$") ? 34 : 12);
    } else {
      timer.current = window.setTimeout(() => {
        setLine((l) => l + 1);
        setChars(0);
      }, line === TERM_LINES.length - 1 ? 4200 : 240);
    }
    return () => window.clearTimeout(timer.current);
  }, [line, chars]);

  return (
    <div className="border-[3px] border-ink bg-night text-paper shadow-hard-verm h-full flex flex-col">
      <div className="flex items-center gap-2 border-b-[3px] border-paper/25 px-3 py-2">
        <span className="w-2.5 h-2.5 bg-verm" />
        <span className="w-2.5 h-2.5 bg-paper/30" />
        <span className="w-2.5 h-2.5 bg-paper/30" />
        <span className="ml-2 font-jp text-[10px] tracking-[0.25em] text-paper/50">
          headless smoke test · no display needed
        </span>
        <CopyBtn
          dark
          className="ml-auto"
          text="cargo run --manifest-path Cargo.toml -p komadesk-desktop -- --smoke-test"
        />
      </div>
      <div className="p-4 font-jp text-[11px] sm:text-xs leading-relaxed overflow-hidden flex-1">
        {TERM_LINES.slice(0, line).map((l, i) => (
          <p key={i} className={l.cls}>
            {l.text}
          </p>
        ))}
        {line < TERM_LINES.length && (
          <p className={TERM_LINES[line].cls}>
            {TERM_LINES[line].text.slice(0, chars)}
            <span className="caret text-verm">▊</span>
          </p>
        )}
      </div>
      <div className="border-t-[3px] border-paper/25 px-4 py-2.5 flex flex-wrap gap-2">
        {["--smoke-test", "no browser", "no node", "no docker", "CI: win / macos / linux"].map((t) => (
          <span key={t} className="font-jp text-[9px] tracking-[0.2em] uppercase border border-paper/30 px-2 py-1 text-paper/60">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute right-0 top-10 w-72 h-72 halftone opacity-50 [mask-image:radial-gradient(circle,black,transparent_70%)] pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead
          no="02"
          jp="原生スタック"
          title={
            <>
              Built native.
              <br />
              <span className="text-verm">Stays native.</span>
            </>
          }
          sub="No Chromium. No Electron. No 400 MB runtime riding along. KomaDesk is one lean Rust binary that draws its own pixels, fetches its own pages and keeps its own database."
        />

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 items-stretch">
          <div className="grid sm:grid-cols-2 gap-5 content-start">
            {STACK.map((s, i) => (
              <Reveal key={s.name} delay={i * 90} className={i % 2 === 1 ? "sm:translate-y-6" : ""}>
                <div className="group border-[3px] border-ink bg-paper p-5 shadow-hard h-full transition-all duration-200 hover:-translate-y-1.5 hover:shadow-hard-lg hover:bg-paper-2">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink group-hover:text-verm transition-colors">{ICONS[s.name]}</span>
                    <span className="font-jp text-[9px] tracking-[0.2em] border-2 border-ink px-1.5 py-0.5 group-hover:bg-ink group-hover:text-paper transition-colors">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-disp uppercase text-xl leading-tight">{s.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal dir="right" delay={150} className="min-h-[360px]">
            <TypeTerm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
