import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { asset, READER_PAGES, type ReaderMode } from "../data";
import { Reveal, SectionHead, Keycap } from "./ui";

const MODE_LABEL: Record<ReaderMode, string> = {
  strip: "LONG STRIP",
  page: "SINGLE PAGE",
  spread: "DOUBLE SPREAD",
};

type Fit = "width" | "height" | "original";

function Seg<T extends string>({
  options,
  value,
  onChange,
  disabled,
  hints,
}: {
  options: { v: T; label: string; jp?: string }[];
  value: T;
  onChange: (v: T) => void;
  disabled?: boolean;
  hints?: Partial<Record<T, string>>;
}) {
  return (
    <div className={cn("grid border-2 border-paper/30", disabled && "opacity-40 pointer-events-none")} style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      {options.map((o) => (
        <button
          key={o.v}
          onClick={() => onChange(o.v)}
          className={cn(
            "px-2 py-2 text-[11px] font-bold tracking-widest uppercase transition-colors border-r-2 border-paper/30 last:border-r-0",
            value === o.v ? "bg-verm text-paper" : "text-paper/60 hover:bg-paper/10 hover:text-paper"
          )}
        >
          {o.label}
          {o.jp && <span className="block font-jp text-[9px] font-normal opacity-70">{o.jp}</span>}
          {hints?.[o.v] && (
            <span className="ml-1 font-jp text-[9px] opacity-60">[{hints[o.v]}]</span>
          )}
        </button>
      ))}
    </div>
  );
}

function Slider({
  label,
  jp,
  value,
  min,
  max,
  step,
  onChange,
  fmt,
  disabled,
}: {
  label: string;
  jp: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  fmt: (v: number) => string;
  disabled?: boolean;
}) {
  return (
    <label className={cn("block", disabled && "opacity-40 pointer-events-none")}>
      <span className="flex items-baseline justify-between mb-1.5">
        <span className="text-[11px] font-bold tracking-widest uppercase text-paper/80">
          {label} <span className="font-jp text-paper/40 ml-1">{jp}</span>
        </span>
        <span className="font-jp text-[11px] text-verm">{fmt(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </label>
  );
}

export default function ReaderDemo() {
  const [mode, setMode] = useState<ReaderMode>("page");
  const [idx, setIdx] = useState(1);
  const [rtl, setRtl] = useState(true);
  const [fit, setFit] = useState<Fit>("width");
  const [zoom, setZoom] = useState(1);
  const [gap, setGap] = useState(12);
  const [brightness, setBrightness] = useState(1.05);
  const [warm, setWarm] = useState(0.22);
  const [flash, setFlash] = useState<string | null>(null);
  const [stripProg, setStripProg] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const flashTimer = useRef<number | undefined>(undefined);

  const pageCount = READER_PAGES.length;
  const filter = `brightness(${brightness.toFixed(2)}) sepia(${(warm * 0.55).toFixed(2)}) saturate(${(1 - warm * 0.25).toFixed(2)})`;

  const doFlash = useCallback((msg: string) => {
    setFlash(msg);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 1100);
  }, []);

  const setModeF = useCallback(
    (m: ReaderMode) => {
      setMode(m);
      doFlash(`MODE → ${MODE_LABEL[m]}`);
    },
    [doFlash]
  );

  const turn = useCallback(
    (dir: 1 | -1) => {
      setIdx((i) => {
        const n = (i + dir + pageCount) % pageCount;
        doFlash(dir === 1 ? "NEXT PAGE »" : "« PREV PAGE");
        return n;
      });
    },
    [doFlash, pageCount]
  );

  const toggleRtl = useCallback(() => {
    setRtl((r) => {
      doFlash(r ? "DIRECTION → LTR" : "DIRECTION → RTL");
      return !r;
    });
  }, [doFlash]);

  /* keyboard + cross-component events */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const k = e.key.toLowerCase();
      // v / r / m / [ / ] / t arrive as kd:* events dispatched by the Shortcuts panel
      if (k === "arrowright") turn(rtl ? -1 : 1);
      else if (k === "arrowleft") turn(rtl ? 1 : -1);
    };
    const onMode = (e: Event) => setModeF((e as CustomEvent<ReaderMode>).detail);
    const onPage = (e: Event) => turn((e as CustomEvent<1 | -1>).detail);
    const onRtl = () => toggleRtl();
    const onWarm = () =>
      setWarm((w) => {
        const next = w > 0.05 ? 0 : 0.5;
        doFlash(next > 0 ? "WARM TINT ON — 暖色" : "WARM TINT OFF");
        return next;
      });

    window.addEventListener("keydown", onKey);
    window.addEventListener("kd:mode", onMode);
    window.addEventListener("kd:page", onPage);
    window.addEventListener("kd:rtl", onRtl);
    window.addEventListener("kd:warm", onWarm);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("kd:mode", onMode);
      window.removeEventListener("kd:page", onPage);
      window.removeEventListener("kd:rtl", onRtl);
      window.removeEventListener("kd:warm", onWarm);
      window.clearTimeout(flashTimer.current);
    };
  }, [setModeF, turn, toggleRtl, rtl, doFlash]);

  const progress =
    mode === "page" ? (idx + 1) / pageCount : mode === "spread" ? 1 : Math.max(stripProg, 0.02);

  const nextIsLeft = rtl; // in RTL the "next" half is on the left
  const page = READER_PAGES[idx];

  const imgClass = (extra?: string) =>
    cn(
      fit === "width" && "w-full h-auto max-h-full object-contain",
      fit === "height" && "h-full w-auto max-w-full object-contain",
      fit === "original" && "w-auto h-auto max-w-none",
      extra
    );

  return (
    <section id="reader" className="relative bg-night text-paper py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 halftone-paper opacity-[0.07] pointer-events-none" aria-hidden />
      <div className="absolute -left-32 top-1/3 w-[480px] h-[480px] speedlines-verm opacity-70 pointer-events-none" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead
          no="01"
          jp="読書モード"
          dark
          title={
            <>
              Three ways to<br />
              turn a <span className="text-verm">page.</span>
            </>
          }
          sub="Long Strip, Single Page or Double Spread — with RTL/LTR paging, fit modes, zoom, page gap, brightness and a warm night tint. Below is a live miniature of the native reader. Drive it with your keyboard: V · R · M · [ · ] · T."
        />

        <div className="grid lg:grid-cols-[1fr_300px] gap-6 items-start">
          {/* ------------------------------ stage ------------------------------ */}
          <Reveal>
            <div className="border-[3px] border-paper/70 bg-night-2 shadow-hard-paper">
              {/* toolbar */}
              <div className="flex flex-wrap items-center gap-3 border-b-[3px] border-paper/70 px-4 py-2.5">
                <span className="font-jp text-[11px] tracking-[0.2em] text-paper/60 truncate">
                  {mode === "spread"
                    ? "Spread — The Serpent Wakes · 蛇神覚醒"
                    : mode === "strip"
                      ? "Ch. 47 — The Descent · 降下"
                      : page.label}
                </span>
                <span className="ml-auto font-jp text-[11px] text-verm tracking-widest">
                  {mode === "page" ? `P.${idx + 1} / ${pageCount}` : mode === "spread" ? "見開き" : `${Math.round(stripProg * 100)}%`}
                </span>
              </div>

              {/* mode switch */}
              <div className="grid grid-cols-3 border-b-[3px] border-paper/70">
                {(
                  [
                    { v: "strip" as ReaderMode, l: "Long Strip", jp: "縦長", key: "V" },
                    { v: "page" as ReaderMode, l: "Single Page", jp: "単頁", key: "R" },
                    { v: "spread" as ReaderMode, l: "Double Spread", jp: "見開き", key: "M" },
                  ]
                ).map((m) => (
                  <button
                    key={m.v}
                    onClick={() => setModeF(m.v)}
                    className={cn(
                      "px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors border-r-[3px] border-paper/70 last:border-r-0",
                      mode === m.v ? "bg-verm text-paper" : "text-paper/55 hover:bg-paper/10 hover:text-paper"
                    )}
                  >
                    <span className="font-jp mr-2 opacity-70">{m.jp}</span>
                    {m.l}
                    <span className="hidden sm:inline font-jp text-[9px] opacity-60 ml-2">[{m.key}]</span>
                  </button>
                ))}
              </div>

              {/* viewport */}
              <div className="relative h-[52vh] md:h-[58vh] overflow-hidden bg-[#0e0c08]">
                {flash && (
                  <div
                    key={flash}
                    className="absolute top-3 left-1/2 -translate-x-1/2 z-20 bg-verm text-paper font-jp text-xs tracking-[0.25em] px-3 py-1.5 page-in"
                  >
                    {flash}
                  </div>
                )}

                {mode === "strip" && (
                  <div
                    ref={stripRef}
                    className="h-full overflow-y-auto scroll-ink"
                    onScroll={(e) => {
                      const el = e.currentTarget;
                      const max = el.scrollHeight - el.clientHeight;
                      setStripProg(max > 0 ? el.scrollTop / max : 0);
                    }}
                  >
                    <img
                      src={asset("images/strip.jpg")}
                      alt="Long strip — The Descent"
                      className="w-full h-auto mx-auto"
                      style={{ filter, paddingBlock: gap }}
                      draggable={false}
                    />
                  </div>
                )}

                {mode === "page" && (
                  <div className={cn("relative h-full grid place-items-center", fit === "original" && "overflow-auto scroll-ink")}>
                    <img
                      key={`${idx}-${rtl}`}
                      src={page.src}
                      alt={page.label}
                      className={imgClass("page-in max-h-full")}
                      style={{
                        filter,
                        ["--page-dir" as string]: nextIsLeft ? -1 : 1,
                        transform: fit === "original" ? `scale(${zoom})` : undefined,
                        transition: "transform 0.2s ease",
                      }}
                      draggable={false}
                    />
                    {/* click zones */}
                    <button
                      aria-label={nextIsLeft ? "Next page" : "Previous page"}
                      onClick={() => turn(nextIsLeft ? 1 : -1)}
                      className="absolute inset-y-0 left-0 w-1/3 cursor-pointer group"
                    >
                      <span className="absolute inset-y-0 left-0 w-1.5 bg-verm opacity-0 group-hover:opacity-80 transition-opacity" />
                    </button>
                    <button
                      aria-label={nextIsLeft ? "Previous page" : "Next page"}
                      onClick={() => turn(nextIsLeft ? -1 : 1)}
                      className="absolute inset-y-0 right-0 w-1/3 cursor-pointer group"
                    >
                      <span className="absolute inset-y-0 right-0 w-1.5 bg-verm opacity-0 group-hover:opacity-80 transition-opacity" />
                    </button>
                    <span className="pointer-events-none absolute bottom-2 font-jp text-[10px] tracking-[0.3em] text-paper/40">
                      {rtl ? "← クリックで次頁 · NEXT ON LEFT" : "次頁は右 → · NEXT ON RIGHT"}
                    </span>
                  </div>
                )}

                {mode === "spread" && (
                  <div className={cn("h-full grid place-items-center", fit === "original" ? "overflow-auto scroll-ink" : "overflow-hidden")}>
                    <img
                      src={asset("images/spread.jpg")}
                      alt="Double spread — The Serpent Wakes"
                      className={imgClass("max-h-full")}
                      style={{
                        filter,
                        transform: fit === "original" ? `scale(${zoom})` : undefined,
                        transition: "transform 0.2s ease",
                      }}
                      draggable={false}
                    />
                    <span className="pointer-events-none absolute inset-y-4 left-1/2 w-px bg-gradient-to-b from-transparent via-black/50 to-transparent" aria-hidden />
                  </div>
                )}
              </div>

              {/* bottom bar */}
              <div className="flex items-center gap-4 border-t-[3px] border-paper/70 px-4 py-3">
                <button
                  onClick={() => turn(-1)}
                  className="border-2 border-paper/40 px-3 py-1.5 font-jp text-sm hover:bg-verm hover:border-verm hover:text-paper transition-colors"
                >
                  [ −
                </button>
                <div className="flex-1 h-2.5 border-2 border-paper/40 bg-night relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-verm transition-[width] duration-300"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
                <button
                  onClick={() => turn(1)}
                  className="border-2 border-paper/40 px-3 py-1.5 font-jp text-sm hover:bg-verm hover:border-verm hover:text-paper transition-colors"
                >
                  + ]
                </button>
                <span className="hidden sm:block font-jp text-[10px] tracking-widest text-paper/40">
                  {rtl ? "右→左 RTL" : "左→右 LTR"} · 自動保存 ✔
                </span>
              </div>
            </div>
          </Reveal>

          {/* ------------------------------ controls ------------------------------ */}
          <Reveal delay={140}>
            <div className="border-[3px] border-paper/70 bg-night-2 p-5 space-y-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <span className="font-disp uppercase text-sm tracking-wide">Reader panel</span>
                <span className="font-jp text-[10px] text-verm tracking-[0.3em]">設定</span>
              </div>

              <div>
                <p className="text-[11px] font-bold tracking-widest uppercase text-paper/80 mb-1.5">
                  Direction <span className="font-jp text-paper/40 ml-1">方向</span>
                </p>
                <Seg
                  options={[
                    { v: "rtl", label: "RTL", jp: "右→左" },
                    { v: "ltr", label: "LTR", jp: "左→右" },
                  ]}
                  value={rtl ? "rtl" : "ltr"}
                  onChange={(v) => {
                    if ((v === "rtl") !== rtl) toggleRtl();
                  }}
                />
              </div>

              <div>
                <p className="text-[11px] font-bold tracking-widest uppercase text-paper/80 mb-1.5">
                  Fit <span className="font-jp text-paper/40 ml-1">適合</span>
                </p>
                <Seg
                  options={[
                    { v: "width", label: "Width" },
                    { v: "height", label: "Height" },
                    { v: "original", label: "1:1" },
                  ]}
                  value={fit}
                  onChange={setFit}
                  disabled={mode === "strip"}
                />
              </div>

              <Slider
                label="Zoom"
                jp="拡大"
                value={zoom}
                min={1}
                max={2.5}
                step={0.05}
                onChange={setZoom}
                fmt={(v) => `${v.toFixed(2)}×`}
                disabled={fit !== "original"}
              />
              <Slider label="Page gap" jp="間隔" value={gap} min={0} max={48} step={2} onChange={setGap} fmt={(v) => `${v}px`} />
              <Slider
                label="Brightness"
                jp="明度"
                value={brightness}
                min={0.5}
                max={1.3}
                step={0.01}
                onChange={setBrightness}
                fmt={(v) => `${Math.round(v * 100)}%`}
              />
              <Slider label="Warm tint" jp="暖色" value={warm} min={0} max={1} step={0.02} onChange={setWarm} fmt={(v) => `${Math.round(v * 100)}%`} />

              <div className="border-2 border-paper/20 bg-night p-3">
                <p className="font-jp text-[9px] tracking-[0.3em] text-paper/40 mb-1">LIVE CSS · 出力</p>
                <code className="block font-jp text-[10.5px] leading-relaxed text-verm break-all">
                  filter: {filter};
                </code>
              </div>

              <p className="font-jp text-[10px] leading-relaxed text-paper/40">
                Progress & last page persist to SQLite — close the app mid-chapter and resume exactly where you stopped.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-jp text-[11px] tracking-widest text-paper/45">
            <span className="text-verm">▸ TRY IT:</span>
            <span className="flex items-center gap-1.5"><Keycap dark>V</Keycap> strip</span>
            <span className="flex items-center gap-1.5"><Keycap dark>R</Keycap> page</span>
            <span className="flex items-center gap-1.5"><Keycap dark>M</Keycap> spread</span>
            <span className="flex items-center gap-1.5"><Keycap dark>[</Keycap><Keycap dark>]</Keycap> pages</span>
            <span className="flex items-center gap-1.5"><Keycap dark>T</Keycap> direction</span>
            <span className="flex items-center gap-1.5"><Keycap dark>←</Keycap><Keycap dark>→</Keycap> follows {rtl ? "RTL" : "LTR"}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
