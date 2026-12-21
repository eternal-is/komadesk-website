import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { Seal, Keycap } from "./ui";

const LINKS = [
  { href: "#reader", label: "Reader" },
  { href: "#stack", label: "Stack" },
  { href: "#sources", label: "Sources" },
  { href: "#library", label: "Library" },
  { href: "#keys", label: "Keys" },
  { href: "#install", label: "Install" },
];

export default function Nav() {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("kd_theme");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
        return true;
      }
    } catch {
      // ignore
    }
    return false;
  });

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("kd_theme", next ? "dark" : "light");
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
      setScrolled(h.scrollTop > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("kd:palette"));
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 bg-paper border-b-[3px] border-ink transition-shadow",
        scrolled && "shadow-[0_4px_0_0_rgba(26,23,18,0.12)]"
      )}
    >
      {/* reading progress */}
      <div
        className="absolute top-0 left-0 h-[3px] bg-verm z-10 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-4 md:px-8 flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-3 group">
          <Seal size={38} className="transition-transform duration-200 group-hover:-rotate-6" />
          <span className="leading-none">
            <span className="block font-disp text-lg tracking-tight uppercase">KomaDesk</span>
            <span className="block font-jp text-[10px] tracking-[0.3em] text-tone mt-0.5">
              ネイティブ マンガ リーダー
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-3 py-2 text-sm font-semibold tracking-wide uppercase hover:text-verm transition-colors after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-[3px] after:bg-verm after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://eternal-is.github.io/komadesk-desktop/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 border-2 border-ink bg-verm text-paper px-3 py-1.5 text-xs font-disp uppercase tracking-wider shadow-hard-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
          >
            Web App ↗
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleDark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Light mode" : "Dark mode"}
            className="inline-grid place-items-center border-2 border-ink bg-paper w-10 h-10 shadow-hard-sm hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            {dark ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={openPalette}
            aria-keyshortcuts="Control+K"
            className="hidden sm:inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1.5 text-sm font-semibold shadow-hard-sm hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            title="Quick search"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="2" />
              <path d="m9.5 9.5 3.5 3.5" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="hidden md:inline">Search</span>
            <Keycap className="!min-w-0 !px-1.5 !py-0 text-[10px]">Ctrl K</Keycap>
          </button>

          <a
            href="https://github.com/eternal-is/komadesk-desktop"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="inline-grid place-items-center border-2 border-ink bg-ink text-paper w-10 h-10 shadow-hard-sm hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 1.5A10.5 10.5 0 0 0 1.5 12c0 4.64 3.01 8.58 7.18 9.97.53.1.72-.23.72-.5v-1.77c-2.92.64-3.54-1.4-3.54-1.4-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.05.07 1.6 1.08 1.6 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.66-1.4-2.33-.27-4.78-1.17-4.78-5.2 0-1.14.41-2.08 1.08-2.82-.11-.26-.47-1.33.1-2.77 0 0 .88-.28 2.88 1.08a10 10 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.57 1.44.21 2.51.1 2.77.67.74 1.08 1.68 1.08 2.82 0 4.04-2.46 4.92-4.8 5.18.38.33.71.97.71 1.96v2.9c0 .28.19.61.73.5A10.51 10.51 0 0 0 22.5 12 10.5 10.5 0 0 0 12 1.5Z" />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="lg:hidden inline-grid place-items-center border-2 border-ink w-10 h-10 bg-paper shadow-hard-sm hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              {open ? (
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.4" />
              ) : (
                <path d="M2 4h12M2 8h12M2 12h8" stroke="currentColor" strokeWidth="2.4" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        id="mobile-nav"
        className={cn(
          "lg:hidden overflow-hidden border-ink bg-paper transition-[max-height] duration-300",
          open ? "max-h-96 border-t-2" : "max-h-0"
        )}
      >
        <nav className="px-4 py-3 grid grid-cols-2 gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-2 border-ink px-3 py-2.5 text-sm font-semibold uppercase bg-paper-2 hover:bg-verm hover:text-paper transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://eternal-is.github.io/komadesk-desktop/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="col-span-2 border-2 border-ink px-3 py-2.5 text-sm font-disp uppercase bg-verm text-paper text-center"
          >
            Launch Web App 3.0 ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
