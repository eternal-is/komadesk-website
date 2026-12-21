import { DATA_PATHS } from "../data";
import { CopyBtn, Reveal, SectionHead } from "./ui";

const TREE = [
  { name: "komadesk.db", note: "one portable file", root: true },
  { name: "├── library", note: "titles · covers · sources" },
  { name: "├── chapters", note: "read-state · page progress" },
  { name: "├── history", note: "last visited · timestamps" },
  { name: "├── categories", note: "shelves · favorites" },
  { name: "└── settings", note: "reader prefs · warm tint" },
];

const CHECKS = [
  {
    t: "Bundled SQLite, zero servers",
    d: "rusqlite ships inside the binary. No PostgreSQL, no cloud account, no sync daemon phoning home.",
  },
  {
    t: "One-file portable backup",
    d: "Settings → Native Backup exports komadesk-backup.json — library, history and settings — and imports it on any machine.",
  },
  {
    t: "Read-state that survives sources",
    d: "Progress is keyed to the title, not the scraper. Switch from Katana to Geko mid-series and keep your place.",
  },
  {
    t: "No telemetry. Ever.",
    d: "The only network traffic KomaDesk generates is the manga you asked for.",
  },
];

export default function DataVault() {
  return (
    <section id="data" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute right-0 top-0 w-80 h-80 halftone opacity-40 [mask-image:radial-gradient(circle,black,transparent_70%)] pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead
          no="06"
          jp="手元データ"
          title={
            <>
              Your data never
              <br />
              leaves the <span className="text-verm">desk.</span>
            </>
          }
          sub="Everything — library, read-state, history, settings — lives in a single bundled SQLite file in your OS app-data folder. Move machines by copying one file."
        />

        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-8 items-start">
          <Reveal dir="left">
            <div className="border-[3px] border-ink bg-ink text-paper shadow-hard">
              <div className="flex items-center gap-2 border-b-[3px] border-paper/25 px-4 py-2.5">
                <span className="w-2.5 h-2.5 bg-verm" />
                <span className="w-2.5 h-2.5 bg-paper/30" />
                <span className="w-2.5 h-2.5 bg-paper/30" />
                <span className="ml-2 font-jp text-[10px] tracking-[0.25em] text-paper/50">schema · 一枚のデータベース</span>
              </div>
              <div className="p-5 font-jp text-xs sm:text-[13px] leading-loose">
                {TREE.map((row) => (
                  <p key={row.name} className="flex items-baseline gap-3 group hover:text-verm transition-colors">
                    <span className={row.root ? "text-verm font-bold" : "text-paper/85"}>{row.name}</span>
                    <span className="text-paper/35 text-[10px] tracking-widest uppercase">{row.note}</span>
                  </p>
                ))}
              </div>
              <div className="border-t-[3px] border-paper/25 p-5 space-y-3">
                <p className="font-jp text-[10px] tracking-[0.3em] text-paper/40 mb-1">WHERE IT LIVES · 保存場所</p>
                {DATA_PATHS.map((p) => (
                  <div key={p.os} className="flex items-center gap-3 group">
                    <span className="font-jp text-[10px] w-16 shrink-0 text-verm tracking-widest uppercase">{p.os}</span>
                    <code className="flex-1 min-w-0 truncate font-jp text-[11px] text-paper/80 group-hover:text-paper">
                      {p.path}
                    </code>
                    <CopyBtn dark text={p.path} />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {CHECKS.map((c, i) => (
              <Reveal key={c.t} delay={i * 80} dir="right">
                <div className="group flex gap-4 border-[3px] border-ink bg-paper p-5 shadow-hard-sm hover:shadow-hard hover:-translate-y-0.5 transition-all">
                  <span className="shrink-0 mt-0.5 w-8 h-8 grid place-items-center bg-verm text-paper border-2 border-ink group-hover:rotate-6 transition-transform">
                    <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M2 7.5 5.5 11 12 3" stroke="currentColor" strokeWidth="2.6" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-disp uppercase text-base tracking-wide">{c.t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{c.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={340} dir="right">
              <div className="border-[3px] border-ink bg-paper-2 p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-jp text-[10px] tracking-[0.3em] text-tone">BACKUP FORMAT · バックアップ</p>
                  <CopyBtn
                    text='{ "app": "komadesk", "version": 4, "library": ["…"], "history": ["…"], "settings": {"mode": "strip", "rtl": true, "warm": 0.2} }'
                  />
                </div>
                <pre className="font-jp text-[11px] leading-relaxed text-ink/80 overflow-x-auto scroll-paper">{`{
  "app": "komadesk",
  "version": 4,
  "library":  [ "titles, statuses, categories" ],
  "history":  [ "chapters, pages, timestamps" ],
  "settings": { "mode": "strip", "rtl": true, "warm": 0.2 }
}`}</pre>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
