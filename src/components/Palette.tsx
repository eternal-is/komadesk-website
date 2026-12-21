import { useEffect, useMemo, useRef, useState } from "react";
import { MANGA, SOURCES } from "../data";
import { cn } from "../utils/cn";
import { Keycap } from "./ui";

type Action = {
  id: string;
  label: string;
  jp: string;
  group: string;
  run: () => void;
};

const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const fire = (name: string, detail?: unknown) => window.dispatchEvent(new CustomEvent(name, { detail }));

const ACTIONS: Action[] = [
  { id: "strip", label: "Reader → Long Strip mode", jp: "縦長", group: "Reader", run: () => { fire("kd:mode", "strip"); scroll("reader"); } },
  { id: "page", label: "Reader → Single Page mode", jp: "単頁", group: "Reader", run: () => { fire("kd:mode", "page"); scroll("reader"); } },
  { id: "spread", label: "Reader → Double Spread mode", jp: "見開き", group: "Reader", run: () => { fire("kd:mode", "spread"); scroll("reader"); } },
  { id: "rtl", label: "Flip reading direction RTL ⇄ LTR", jp: "方向", group: "Reader", run: () => { fire("kd:rtl"); scroll("reader"); } },
  { id: "warm", label: "Toggle warm tint", jp: "暖色", group: "Reader", run: () => fire("kd:warm") },
  { id: "g-reader", label: "Go to → The Reader demo", jp: "読", group: "Jump", run: () => scroll("reader") },
  { id: "g-stack", label: "Go to → Native stack", jp: "層", group: "Jump", run: () => scroll("stack") },
  { id: "g-sources", label: "Go to → Sources ledger", jp: "源", group: "Jump", run: () => scroll("sources") },
  { id: "g-library", label: "Go to → Library", jp: "棚", group: "Jump", run: () => scroll("library") },
  { id: "g-keys", label: "Go to → Keyboard map", jp: "鍵", group: "Jump", run: () => scroll("keys") },
  { id: "g-data", label: "Go to → Your data", jp: "データ", group: "Jump", run: () => scroll("data") },
  { id: "g-install", label: "Go to → Install", jp: "導入", group: "Jump", run: () => scroll("install") },
  { id: "repo", label: "Open GitHub repository ↗", jp: "github", group: "Links", run: () => window.open("https://github.com/eternal-is/komadesk-desktop", "_blank", "noopener,noreferrer") },
  { id: "releases", label: "Open v3.0 release ↗", jp: "リリース", group: "Links", run: () => window.open("https://github.com/eternal-is/komadesk-desktop/releases/tag/v3.0.0", "_blank", "noopener,noreferrer") },
  { id: "webapp", label: "Launch KomaDesk 3.0 Web App ↗", jp: "ウェブ版", group: "Links", run: () => window.open("https://eternal-is.github.io/komadesk-desktop/", "_blank", "noopener,noreferrer") },
  ...MANGA.map((m) => ({
    id: `manga-${m.id}`,
    label: `${m.title} (${m.source} · ${m.cats.join(", ")})`,
    jp: m.jp,
    group: "Library",
    run: () => scroll("library"),
  })),
  ...SOURCES.map((s) => ({
    id: `source-${s.name.toLowerCase()}`,
    label: `Source → ${s.name} (${s.kind})`,
    jp: s.jp,
    group: "Sources",
    run: () => scroll("sources"),
  })),
];

export default function Palette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setQ("");
      setSel(0);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        setQ("");
        setSel(0);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("kd:palette", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("kd:palette", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return ACTIONS;
    return ACTIONS.filter(
      (a) => a.label.toLowerCase().includes(s) || a.jp.includes(q.trim()) || a.group.toLowerCase().includes(s)
    );
  }, [q]);

  useEffect(() => {
    setSel(0);
  }, [q]);

  useEffect(() => {
    if (!open) return;
    const active = listRef.current?.querySelector<HTMLElement>(`[data-idx="${sel}"]`);
    active?.scrollIntoView({ block: "nearest" });
  }, [sel, open]);

  const run = (a: Action) => {
    setOpen(false);
    a.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && filtered[sel]) {
      run(filtered[sel]);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      className="fixed inset-0 z-[90] bg-ink/75 backdrop-blur-[2px] flex items-start justify-center pt-[14vh] px-4"
      onMouseDown={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl border-[3px] border-ink bg-paper shadow-hard-lg page-in"
        style={{ ["--page-dir" as string]: 0 }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b-[3px] border-ink px-4 py-3">
          <svg width="16" height="16" viewBox="0 0 14 14" fill="none" className="text-verm shrink-0" aria-hidden>
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="2" />
            <path d="m9.5 9.5 3.5 3.5" stroke="currentColor" strokeWidth="2" />
          </svg>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Search the desk… 検索"
            className="flex-1 bg-transparent outline-none font-body text-base placeholder:text-tone"
          />
          <Keycap>esc</Keycap>
        </div>

        <div ref={listRef} className="max-h-[46vh] overflow-y-auto scroll-paper p-2">
          {filtered.length === 0 && (
            <p className="p-6 text-center font-jp text-sm text-tone">何も見つかりません — nothing matches “{q}”.</p>
          )}
          {filtered.map((a, i) => (
            <button
              key={a.id}
              type="button"
              data-idx={i}
              onClick={() => run(a)}
              onMouseEnter={() => setSel(i)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors border-2 border-transparent",
                i === sel ? "bg-ink text-paper" : "hover:bg-paper-2"
              )}
            >
              <span className={cn("font-jp text-sm w-10 shrink-0 text-center", i === sel ? "text-verm" : "text-verm/80")}>
                {a.jp}
              </span>
              <span className="flex-1 text-sm font-semibold">{a.label}</span>
              <span className={cn("font-jp text-[9px] tracking-[0.25em] uppercase", i === sel ? "text-paper/50" : "text-tone")}>
                {a.group}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t-[3px] border-ink px-4 py-2 font-jp text-[10px] tracking-widest text-tone">
          <span>↑↓ navigate</span>
          <span>↵ run</span>
          <span className="ml-auto text-verm">KOMADESK QUICK SEARCH</span>
        </div>
      </div>
    </div>
  );
}
