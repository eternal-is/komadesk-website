import { Seal } from "./ui";
import Ticker from "./Ticker";

const COLS = [
  {
    h: "Project",
    links: [
      { l: "Repository", href: "https://github.com/eternal-is/komadesk-desktop" },
      { l: "Web App (Live)", href: "https://eternal-is.github.io/komadesk-desktop/" },
      { l: "Releases (v3.0)", href: "https://github.com/eternal-is/komadesk-desktop/releases/tag/v3.0.0" },
      { l: "KomaDesk Alpha", href: "https://github.com/eternal-is/komadesk-alpha" },
      { l: "Issues", href: "https://github.com/eternal-is/komadesk-desktop/issues" },
    ],
  },
  {
    h: "Sources",
    links: [
      { l: "MangaKatana", href: "https://mangakatana.com" },
      { l: "MangaGeko", href: "https://www.mangageko.com" },
      { l: "MangaHub", href: "https://mangahub.io" },
    ],
  },
  {
    h: "Colophon",
    links: [
      { l: "Rust · eframe/egui · Tokio", href: "https://www.rust-lang.org" },
      { l: "Set in Archivo Black & Space Grotesk", href: "#top" },
      { l: "日本語: DotGothic16", href: "#top" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-ink text-paper">
      <Ticker reverse />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8 pt-16 pb-10 overflow-hidden">
        <div className="absolute right-4 top-10 hidden lg:block v-jp font-jp text-paper/15 text-3xl tracking-[0.5em] select-none pointer-events-none" aria-hidden>
          良い読書を — コマデスク
        </div>

        <div className="grid lg:grid-cols-[1.3fr_2fr] gap-12">
          <div>
            <a href="#top" className="inline-flex items-center gap-3 group">
              <Seal size={46} className="transition-transform group-hover:-rotate-6" />
              <span className="font-disp text-2xl uppercase tracking-tight">KomaDesk</span>
            </a>
            <p className="mt-4 font-disp uppercase leading-[0.9] text-5xl md:text-6xl text-outline-paper opacity-70">
              Read<br />native.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/55">
              A native Rust manga reader for MangaHub, MangaGeko and MangaKatana.
              eframe/egui · Tokio · bundled SQLite. One binary, one file, zero webviews.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 content-start">
            {COLS.map((c) => (
              <div key={c.h}>
                <h4 className="font-jp text-[10px] tracking-[0.35em] text-verm uppercase mb-4">{c.h}</h4>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.l}>
                      <a
                        href={l.href}
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm text-paper/70 hover:text-paper transition-colors inline-flex items-center gap-1.5 group"
                      >
                        <span className="w-0 group-hover:w-3 h-[2px] bg-verm transition-all duration-200" />
                        {l.l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t-2 border-paper/15 pt-6 flex flex-wrap items-center gap-4">
          <p className="font-jp text-[11px] tracking-widest text-paper/40">
            © 2026 eternal-is · komadesk-desktop · built with 🦀 + ☕
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-auto inline-grid place-items-center w-11 h-11 border-2 border-paper/40 text-paper/70 hover:bg-verm hover:border-verm hover:text-paper hover:-translate-y-1 transition-all"
          >
            <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M7 12V2M2.5 6.5 7 2l4.5 4.5" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
