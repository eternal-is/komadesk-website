import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { SHORTCUTS, type Shortcut } from "../data";
import { Keycap, Reveal, SectionHead } from "./ui";

function matches(sc: Shortcut, e: KeyboardEvent): boolean {
  const k = e.key.toLowerCase();
  if (sc.keys[0] === "Ctrl") return (e.ctrlKey || e.metaKey) && !e.altKey && k === sc.keys[1].toLowerCase();
  if (e.ctrlKey || e.metaKey || e.altKey) return false;
  if (sc.keys[0] === "F11") return e.key === "F11";
  if (sc.keys[0] === "?") return e.key === "?";
  return k === sc.keys[0].toLowerCase();
}

export default function Shortcuts() {
  const [pressed, setPressed] = useState<string | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const sc = SHORTCUTS.find((s) => matches(s, e));
      if (!sc) return;
      setPressed(sc.label);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setPressed(null), 450);

      if (sc.keys[0] === "Ctrl") {
        e.preventDefault(); // Palette listens for Ctrl+K itself — we only light up the row
      } else if (sc.event) {
        const ev = sc.event;
        if (ev.type === "mode") window.dispatchEvent(new CustomEvent("kd:mode", { detail: ev.mode }));
        else if (ev.type === "page") window.dispatchEvent(new CustomEvent("kd:page", { detail: ev.dir }));
        else window.dispatchEvent(new CustomEvent("kd:rtl"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section id="keys" className="relative bg-night text-paper py-20 md:py-28 overflow-hidden border-y-[3px] border-ink">
      <div className="absolute inset-0 halftone-paper opacity-[0.06] pointer-events-none" aria-hidden />
      <div className="absolute -right-20 -bottom-24 select-none pointer-events-none font-disp text-[22rem] leading-none text-outline-paper opacity-[0.08]" aria-hidden>
        ?
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead
          no="05"
          jp="鍵盤操作"
          dark
          title={
            <>
              Keys, not <span className="text-verm">menus.</span>
            </>
          }
          sub="KomaDesk is built keyboard-first, like a proper desk tool. Go on — press the real keys on your keyboard right now and watch this panel light up. V, R and M even drive the reader above."
        />

        <div className="grid sm:grid-cols-2 gap-3.5 max-w-4xl">
          {SHORTCUTS.map((sc, i) => {
            const isPressed = pressed === sc.label;
            return (
              <Reveal key={sc.label} delay={(i % 2) * 60 + Math.floor(i / 2) * 40}>
                <div
                  className={cn(
                    "flex items-center gap-4 border-2 px-4 py-3.5 transition-all duration-150",
                    isPressed
                      ? "border-verm bg-verm shadow-hard-paper -translate-y-0.5"
                      : "border-paper/25 hover:border-paper/60 bg-night-2"
                  )}
                >
                  <span className="flex items-center gap-1.5 shrink-0">
                    {sc.keys.map((k) => (
                      <Keycap key={k} dark pressed={isPressed}>
                        {k}
                      </Keycap>
                    ))}
                  </span>
                  <span className={cn("text-sm font-semibold", isPressed ? "text-paper" : "text-paper/85")}>
                    {sc.label}
                  </span>
                  <span className={cn("ml-auto font-jp text-sm", isPressed ? "text-paper" : "text-verm")}>
                    {sc.jp}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap items-center gap-4 border-[3px] border-paper/25 bg-night-2 p-5 max-w-4xl">
            <span className="font-jp text-verm text-lg">ドーン!</span>
            <p className="text-sm text-paper/70 leading-relaxed max-w-xl">
              <strong className="text-paper">Ctrl+K</strong> opens the quick-search palette — try it right now on this
              page. It works exactly like it does inside the app: fuzzy over your shelf, jump anywhere.
            </p>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("kd:palette"))}
              className="ml-auto inline-flex items-center gap-2 bg-verm text-paper border-2 border-paper px-4 py-2 font-disp uppercase text-sm shadow-hard-paper hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            >
              Open palette <Keycap dark>Ctrl K</Keycap>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
