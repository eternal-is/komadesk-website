import { MANGA } from "../data";
import { Burst, DuoCover, Reveal } from "./ui";

function MockWindow() {
  const covers = MANGA.slice(0, 6);
  return (
    <div className="relative border-[3px] border-ink bg-paper shadow-hard-lg transition-transform duration-500 will-change-transform rotate-[1.6deg] hover:rotate-0">
      {/* title bar */}
      <div className="flex items-center gap-2 border-b-[3px] border-ink bg-ink px-3 py-2">
        <span className="w-2.5 h-2.5 bg-verm" />
        <span className="w-2.5 h-2.5 bg-paper/40" />
        <span className="w-2.5 h-2.5 bg-paper/40" />
        <span className="ml-3 font-jp text-[11px] tracking-[0.25em] text-paper/80 truncate">
          komadesk — library · 8 titles · 3 sources
        </span>
        <span className="ml-auto font-jp text-[10px] text-verm tracking-widest">v3.0</span>
      </div>

      <div className="grid grid-cols-[92px_1fr] sm:grid-cols-[120px_1fr]">
        {/* sidebar */}
        <div className="border-r-[3px] border-ink bg-paper-2 p-2 sm:p-3 space-y-1">
          {[
            { l: "Library", on: true },
            { l: "Browse", on: false },
            { l: "History", on: false },
            { l: "Sources", on: false },
            { l: "Settings", on: false },
          ].map((it) => (
            <div
              key={it.l}
              className={
                it.on
                  ? "bg-ink text-paper font-jp text-[10px] sm:text-[11px] px-2 py-1.5 tracking-wider"
                  : "font-jp text-[10px] sm:text-[11px] px-2 py-1.5 tracking-wider text-ink/60 hover:bg-ink/10"
              }
            >
              {it.on && <span className="text-verm mr-1">▸</span>}
              {it.l}
            </div>
          ))}
          <div className="pt-2 mt-2 border-t-2 border-ink/15 font-jp text-[9px] tracking-widest text-tone">
            SOURCES
          </div>
          {["Katana", "Geko", "Hub"].map((s, i) => (
            <div key={s} className="flex items-center gap-1.5 font-jp text-[10px] px-2 py-1 text-ink/70">
              <span className={`w-1.5 h-1.5 ${i < 2 ? "bg-verm dot-live" : "bg-tone"}`} />
              {s}
            </div>
          ))}
        </div>

        {/* cover grid */}
        <div className="p-3 sm:p-4 bg-paper">
          <div className="flex items-baseline justify-between mb-3">
            <span className="font-disp text-sm uppercase tracking-wide">Continue reading</span>
            <span className="font-jp text-[10px] text-tone tracking-widest">続きを読む</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {covers.map((m) => (
              <div key={m.id} className="group cursor-pointer">
                <div className="relative">
                  <DuoCover
                    img={m.img}
                    tone={m.tone}
                    alt={m.title}
                    className="aspect-[3/4] border-2 border-ink group-hover:-translate-y-1 group-hover:shadow-hard-sm transition-all duration-200"
                  />
                  {m.unread > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-verm text-paper border-2 border-ink font-jp text-[9px] w-5 h-5 grid place-items-center">
                      {m.unread}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 text-[10px] sm:text-[11px] font-semibold leading-tight truncate">
                  {m.title}
                </div>
                <div className="h-1 mt-1 bg-ink/10 border border-ink/20">
                  <div className="h-full bg-verm" style={{ width: `${m.progress * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* status bar */}
      <div className="flex items-center gap-3 border-t-[3px] border-ink bg-paper-2 px-3 py-1.5 font-jp text-[9px] sm:text-[10px] tracking-widest text-tone">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-verm dot-live" /> TOKIO · 4 WORKERS
        </span>
        <span className="hidden sm:inline">SQLITE 2.4 MB</span>
        <span className="ml-auto">60 FPS</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
      {/* ambient layers */}
      <div className="absolute inset-0 speedlines pointer-events-none" aria-hidden />
      <div className="absolute -right-40 -top-40 w-[560px] h-[560px] speedlines-verm pointer-events-none" aria-hidden />
      <div className="absolute left-0 bottom-0 w-full h-64 halftone mask-fade-b opacity-40 pointer-events-none [transform:rotate(180deg)]" aria-hidden />
      <div
        className="absolute right-[6%] top-24 hidden xl:block v-jp font-jp text-ink/25 text-2xl tracking-[0.6em] select-none pointer-events-none"
        aria-hidden
      >
        机の上の漫画喫茶
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8 grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-10 items-center">
        {/* left — masthead */}
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-jp text-xs tracking-[0.35em] text-tone">エターナル工房 PRESENTS</span>
              <span className="h-[3px] w-10 bg-verm" />
              <span className="font-jp text-xs tracking-[0.25em] border-2 border-ink px-2 py-0.5 bg-paper">
                RUST · EFRAME · TOKIO · SQLITE
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-disp uppercase leading-[0.86] tracking-tight">
              <span className="block text-[17vw] sm:text-8xl md:text-[7.5rem]">Koma</span>
              <span className="block text-[17vw] sm:text-8xl md:text-[7.5rem]">
                <span className="text-verm">Desk</span>
                <span className="text-outline-ink">.exe</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-lg md:text-xl leading-relaxed text-ink/80">
              A <strong className="text-ink font-bold">fully native manga reader</strong> for MangaHub,
              MangaGeko and MangaKatana. One binary, one SQLite file, zero webviews —
              your whole manga shelf, right on the desk.{" "}
              <span className="font-jp text-base text-verm">コマデスク。</span>
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#install"
                className="group inline-flex items-center gap-3 bg-verm text-paper border-[3px] border-ink px-6 py-3.5 font-disp uppercase text-lg tracking-wide shadow-hard hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] transition-all"
              >
                Get the binary
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="transition-transform group-hover:translate-y-0.5" aria-hidden>
                  <path d="M9 2v11M4 9l5 5 5-5M3 16h12" stroke="currentColor" strokeWidth="2.4" />
                </svg>
              </a>
              <a
                href="#reader"
                className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper px-6 py-3.5 font-disp uppercase text-lg tracking-wide shadow-hard hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] transition-all"
              >
                Try the reader <span className="font-jp text-sm">↓</span>
              </a>
              <a
                href="https://eternal-is.github.io/komadesk-desktop/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[3px] border-ink bg-ink text-paper px-6 py-3.5 font-disp uppercase text-lg tracking-wide shadow-hard hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] transition-all"
              >
                Open Web App ↗
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 border-[3px] border-ink bg-paper-2 divide-x-[3px] divide-ink">
              {[
                { n: "3", l: "sources wired" },
                { n: "1", l: "sqlite file" },
                { n: "0", l: "webviews" },
                { n: "60", l: "fps egui" },
              ].map((s) => (
                <div key={s.l} className="px-4 py-3 hover:bg-ink hover:text-paper transition-colors group">
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="font-disp text-3xl text-verm">{s.n}</dd>
                  <dd className="font-jp text-[10px] tracking-[0.2em] uppercase text-tone group-hover:text-paper/70 mt-0.5">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* right — app mock */}
        <Reveal dir="right" delay={200} className="relative">
          <Burst
            text="起動!"
            sub="NATIVE BOOT"
            rot={-10}
            className="absolute -top-8 -left-4 sm:-left-8 z-10 w-24 h-24 sm:w-28 sm:h-28 floaty text-[15px]"
          />
          <Burst
            text="読!"
            rot={9}
            className="absolute -bottom-7 -right-2 sm:-right-5 z-10 w-20 h-20 floaty text-[15px]"
          />
          <MockWindow />
          <div className="absolute -z-10 inset-6 translate-x-5 translate-y-5 halftone opacity-70" aria-hidden />
        </Reveal>
      </div>
    </section>
  );
}
