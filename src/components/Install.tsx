import { INSTALL } from "../data";
import { CopyBtn, Reveal, SectionHead } from "./ui";

export default function Install() {
  const spec = INSTALL.windows;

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
          sub="Rust installed? Then you are two commands from reading on Windows. One repository, one cargo manifest, a native Windows executable — or launch KomaDesk 3.0 right in your browser."
        />

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 items-start">
          <Reveal>
            <div className="border-[3px] border-paper/70 bg-night-2 shadow-hard-paper">
              {/* OS header */}
              <div className="border-b-[3px] border-paper/70 bg-verm text-paper px-4 py-3 flex items-center justify-between">
                <span className="text-sm font-disp uppercase tracking-wide">
                  {INSTALL.windows.label}
                </span>
                <span className="font-jp text-[10px] tracking-[0.3em] opacity-80">
                  {INSTALL.windows.jp} · WIN64
                </span>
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
                <p className="font-jp text-[10px] tracking-[0.35em] text-paper/80">RELEASE v3.0 · リリース</p>
                <h3 className="mt-2 font-disp uppercase text-3xl leading-none">
                  Windows Desktop<br />& Web App 3.0
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/85">
                  Download the Windows release or launch the new KomaDesk 3.0 browser edition with Trending charts — zero backend, local storage, instant reading.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://github.com/eternal-is/komadesk-desktop/releases/tag/v3.0.0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-ink text-paper border-[3px] border-paper px-5 py-3 font-disp uppercase tracking-wide shadow-hard-paper hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path d="M8 1.5v9M4.5 7 8 10.5 11.5 7M2.5 13.5h11" stroke="currentColor" strokeWidth="2.2" />
                    </svg>
                    Release v3.0
                  </a>
                  <a
                    href="https://eternal-is.github.io/komadesk-desktop/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-paper text-ink border-[3px] border-ink px-5 py-3 font-disp uppercase tracking-wide shadow-hard hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
                  >
                    Launch Web App 3.0 ↗
                  </a>
                </div>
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
                  The repo also includes the new <code className="text-verm">KomaDesk 3.0</code> Vite + React web edition under <code className="text-verm">src/</code> —
                  and the native Windows app under <code className="text-verm">desktop/</code>.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
