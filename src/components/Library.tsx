import { useMemo, useState } from "react";
import { cn } from "../utils/cn";
import { MANGA } from "../data";
import { DuoCover, Reveal, SectionHead } from "./ui";

type Tab = "All" | "Reading" | "Plan to Read" | "Completed" | "★ Favorites";
const TABS: Tab[] = ["All", "Reading", "Plan to Read", "Completed", "★ Favorites"];

const STATUS_STYLE: Record<string, string> = {
  Reading: "bg-verm text-paper",
  "Plan to Read": "bg-paper text-ink",
  Completed: "bg-ink text-paper",
};

export default function Library() {
  const [tab, setTab] = useState<Tab>("All");
  const [favs, setFavs] = useState<Set<string>>(
    () => new Set(["steel-requiem", "cafe-mewmew", "hollow-gate"])
  );

  const toggleFav = (id: string) =>
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const counts = useMemo(() => {
    const c: Record<Tab, number> = {
      All: MANGA.length,
      Reading: MANGA.filter((m) => m.status === "Reading").length,
      "Plan to Read": MANGA.filter((m) => m.status === "Plan to Read").length,
      Completed: MANGA.filter((m) => m.status === "Completed").length,
      "★ Favorites": favs.size,
    };
    return c;
  }, [favs]);

  const list = MANGA.filter((m) =>
    tab === "All" ? true : tab === "★ Favorites" ? favs.has(m.id) : m.status === tab
  );

  return (
    <section id="library" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute -left-24 top-16 w-[420px] h-[420px] speedlines opacity-80 pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead
          no="04"
          jp="本棚"
          title={
            <>
              A library that
              <br />
              <span className="text-verm">remembers.</span>
            </>
          }
          sub="Reading statuses, categories, favorites and per-source unread counts — persisted to SQLite on every page turn. The grid below is live: flip tabs, tap a heart, open a volume."
        />

        {/* tabs */}
        <Reveal>
          <div className="flex flex-wrap gap-2.5 mb-8">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "border-[3px] border-ink px-4 py-2 font-disp uppercase text-sm tracking-wide transition-all duration-150",
                  tab === t
                    ? "bg-ink text-paper shadow-hard-verm -translate-y-0.5"
                    : "bg-paper hover:bg-paper-2 shadow-hard-sm hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]"
                )}
              >
                {t} <span className={cn("font-jp text-xs ml-1", tab === t ? "text-verm" : "text-tone")}>{counts[t]}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {list.map((m, i) => (
            <Reveal key={m.id} delay={(i % 4) * 70}>
              <div className="group border-[3px] border-ink bg-paper shadow-hard transition-all duration-200 hover:-translate-y-1.5 hover:shadow-hard-lg">
                <div className="relative">
                  <DuoCover
                    img={m.img}
                    tone={m.tone}
                    alt={m.title}
                    className="aspect-[3/4]"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {m.unread > 0 && (
                    <span className="pointer-events-none absolute top-2 right-2 z-20 bg-verm text-paper border-2 border-ink font-jp text-xs min-w-7 h-7 px-1 grid place-items-center shadow-hard-sm">
                      +{m.unread}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFav(m.id);
                    }}
                    aria-label={favs.has(m.id) ? "Remove from favorites" : "Add to favorites"}
                    className={cn(
                      "absolute top-2 left-2 z-20 w-8 h-8 grid place-items-center border-2 border-ink transition-all duration-150 cursor-pointer",
                      favs.has(m.id)
                        ? "bg-verm text-paper"
                        : "bg-paper text-ink opacity-0 group-hover:opacity-100 hover:bg-verm hover:text-paper"
                    )}
                  >
                    <svg width="15" height="15" viewBox="0 0 16 16" fill={favs.has(m.id) ? "currentColor" : "none"} aria-hidden>
                      <path
                        d="M8 14 2.5 8.6C1 7.1 1 4.7 2.6 3.2 4.1 1.8 6.4 1.9 8 3.4c1.6-1.5 3.9-1.6 5.4-.2 1.6 1.5 1.6 3.9.1 5.4L8 14Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </button>
                  <span className={cn("pointer-events-none absolute bottom-2 left-2 z-20 border-2 border-ink px-2 py-0.5 font-jp text-[10px] tracking-wider", STATUS_STYLE[m.status])}>
                    {m.status.toUpperCase()}
                  </span>
                  {/* open overlay */}
                  <a
                    href="#reader"
                    className="absolute inset-0 z-10 grid place-items-center bg-ink/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <span className="bg-verm text-paper border-2 border-paper px-4 py-2 font-disp uppercase text-sm tracking-wider">
                      Open ▸ 読む
                    </span>
                  </a>
                </div>
                <div className="p-3.5 border-t-[3px] border-ink">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-sm md:text-[15px] leading-tight truncate">{m.title}</h3>
                    <span className="font-jp text-[9px] text-tone tracking-widest shrink-0">{m.source}</span>
                  </div>
                  <p className="font-jp text-[11px] text-verm mt-0.5">{m.jp}</p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="flex-1 h-2 border-2 border-ink bg-paper-2">
                      <div className="h-full bg-verm transition-[width] duration-500" style={{ width: `${m.progress * 100}%` }} />
                    </div>
                    <span className="font-jp text-[10px] text-tone">
                      {m.chapter ?? "—"} · {Math.round(m.progress * 100)}%
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.cats.map((c) => (
                      <span key={c} className="font-jp text-[9px] tracking-wider border border-ink/40 px-1.5 py-0.5 text-ink/60">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {list.length === 0 && (
          <div className="border-[3px] border-dashed border-ink/40 p-12 text-center">
            <p className="font-disp uppercase text-xl">Empty shelf</p>
            <p className="font-jp text-sm text-tone mt-2">何もありません — tap a ♥ on any volume to shelve it here.</p>
          </div>
        )}
      </div>
    </section>
  );
}
