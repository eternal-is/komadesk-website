import { useState } from "react";
import { cn } from "../utils/cn";
import { INSTALL } from "../data";
import { CopyBtn, Reveal, SectionHead } from "./ui";

const OS_KEYS = Object.keys(INSTALL);

export default function Install() {
  const [os, setOs] = useState("windows");
  const spec = INSTALL[os];

  return (
    <section id="install" className="relative bg-night text-paper py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 speedlines-verm opacity-50 pointer-events-none" aria-hidden />
      <div className="absolute inset-0 halftone-paper opacity-[0.05] pointer-events-none" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead
          no="07"
          jp="導入"
          dark
          title={
            <>
              Install in <span className="text-verm">three lines.</span>
            </>
          }
          sub="Rust installed? Then you are two commands from reading. One repository, one cargo manifest, executables for every desktop — built on demand by GitHub Actions."
        />

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 items-start">
          <Reveal>
            <div className="border-[3px] border-paper/70 bg-night-2 shadow-hard-paper">
              {/* OS tabs */}
              <div className="grid grid-cols-3 border-b-[3px] border-paper/70">
                {OS_KEYS.map((k) => (
                  <button
                    key={k}
                    onClick={() => setOs(k)}
                    className={cn(
                      "px-3 py-3 text-sm font-disp uppercase tracking-wide transition-colors border-r-[3px] border-paper/70 last:border-r-0",
                      os === k ? "bg-verm text-paper" : "text-paper/55 hover:bg-paper/10 hover:text-paper"
                    )}
                  >
                    {INSTALL[k].label}
                    <span className="block font-jp text-[9px] font-normal opacity-70 tracking-[0.3em]">
                      {INSTALL[k].jp}
                    </span>
                  </button>
                ))}
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {spec.lines.map((line, i) => (
                  <div key={line.cmd}>
                    <div className="flex items-start gap-3">
                      <span className="font-jp text-verm pt-1 select-none">
                        {String(i + 1).padStart(2, "0")} $
                      </span>
                      <code className="flex-1 min-w-0 font-jp text-[11px] sm:text-xs leading-relaxed text-paper break-all">
                        {line.cmd}
                      </code>
                      <CopyBtn dark text={line.cmd} />
                    </div>
                    {line.note && (
                      <p className="mt-1.5 pl-10 font-jp text-[10px] tracking-widest text-paper/40 uppercase">
                        ↳ {line.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="border-t-[3px] border-paper/70 p-5">
                <p className="font-jp text-[10px] tracking-[0.3em] text-verm mb-3">HEADLESS CHECK · スモークテスト</p>
                <div className="flex items-start gap-3">
                  <code className="flex-1 min-w-0 font-jp text-[11px] leading-relaxed text-paper/80 break-all">
                    cargo run --manifest-path Cargo.toml -p komadesk-desktop -- --smoke-test
                  </code>
                  <CopyBtn dark text="cargo run --manifest-path Cargo.toml -p komadesk-desktop -- --smoke-test" />
                </div>
                <p className="mt-2 font-jp text-[10px] tracking-widest text-paper/40">
                  ↳ validates live scraping, chapter image extraction, native decoding & SQLite — no display required
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={100} dir="right">
              <div className="border-[3px] border-paper/70 bg-verm text-paper p-6 shadow-hard-paper">
                <p className="font-jp text-[10px] tracking-[0.35em] text-paper/80">RELEASE BUILDS · リリース</p>
                <h3 className="mt-2 font-disp uppercase text-3xl leading-none">
                  Windows · macOS<br />· Linux
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/85">
                  A GitHub Actions workflow builds all three executables on demand — tag a release and collect the
                  binaries, no local toolchain required.
                </p>
                <a
                  href="https://github.com/eternal-is/komadesk-desktop/releases"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-3 bg-ink text-paper border-[3px] border-paper px-5 py-3 font-disp uppercase tracking-wide shadow-hard-paper hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M8 1.5v9M4.5 7 8 10.5 11.5 7M2.5 13.5h11" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                  Download v0.4
                </a>
              </div>
            </Reveal>

            <Reveal delay={200} dir="right">
              <div className="border-[3px] border-paper/70 bg-night-2 p-5">
                <p className="font-jp text-[10px] tracking-[0.3em] text-paper/40 mb-3">OR CLONE THE WHOLE DESK</p>
                <div className="flex items-start gap-3">
                  <span className="font-jp text-verm select-none">$</span>
                  <code className="flex-1 min-w-0 font-jp text-[11px] sm:text-xs leading-relaxed text-paper break-all">
                    git clone https://github.com/eternal-is/komadesk-desktop.git
                  </code>
                  <CopyBtn dark text="git clone https://github.com/eternal-is/komadesk-desktop.git" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Rust ≥ 1.75", "eframe / egui", "Tokio", "rusqlite (bundled)", "no node", "no docker", "no webview"].map((t) => (
                    <span key={t} className="font-jp text-[9px] tracking-[0.2em] uppercase border border-paper/30 px-2 py-1 text-paper/60 hover:border-verm hover:text-verm transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={300} dir="right">
              <div className="border-2 border-dashed border-paper/30 p-4 flex items-center gap-3">
                <span className="font-jp text-verm text-xl">※</span>
                <p className="font-jp text-[11px] leading-relaxed text-paper/55">
                  The repo also keeps the original Next.js + PostgreSQL web edition under <code className="text-verm">src/</code> —
                  the native app in <code className="text-verm">desktop/</code> is the recommended build for your laptop.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
