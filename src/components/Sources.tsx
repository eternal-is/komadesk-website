import { SOURCES } from "../data";
import { Reveal, SectionHead } from "./ui";

export default function Sources() {
  return (
    <section id="sources" className="relative bg-paper-2 py-20 md:py-28 border-y-[3px] border-ink overflow-hidden">
      <div className="absolute left-0 bottom-0 w-full h-40 halftone opacity-40 [mask-image:linear-gradient(to_top,black,transparent)] pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead
          no="03"
          jp="三つの源"
          title={
            <>
              Three sources.
              <br />
              One <span className="text-verm">shelf.</span>
            </>
          }
          sub="Every connector is first-class: live HTML scrapers for Katana and Geko, a GraphQL line into MangaHub — all running concurrently on Tokio so the grid fills before you finish reaching for the mouse."
        />

        <div>
          {SOURCES.map((s, i) => (
            <Reveal key={s.name} delay={i * 80}>
              <div className="group relative border-[3px] border-ink bg-paper -mt-[3px] first:mt-0 transition-colors duration-200 hover:bg-ink">
                <div className="grid md:grid-cols-[110px_1.15fr_1fr] gap-5 md:gap-8 p-6 md:p-8 items-start">
                  {/* index */}
                  <div className="flex md:block items-center gap-4">
                    <span className="font-disp text-6xl md:text-7xl leading-none text-outline-ink transition-all duration-200 group-hover:[-webkit-text-stroke-color:var(--color-paper)]">
                      {s.idx}
                    </span>
                    <span className="md:mt-3 block font-jp text-sm text-verm tracking-[0.2em]">{s.jp}</span>
                  </div>

                  {/* identity */}
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-disp uppercase text-2xl md:text-3xl tracking-tight group-hover:text-paper transition-colors">
                        {s.name}
                      </h3>
                      <span className="inline-flex items-center gap-2 border-2 border-ink px-2 py-0.5 font-jp text-[10px] tracking-[0.15em] group-hover:border-verm group-hover:bg-verm group-hover:text-paper transition-colors">
                        <span className={`w-1.5 h-1.5 rounded-full ${s.status.startsWith("LIVE") ? "bg-verm dot-live" : "bg-tone"}`} />
                        {s.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-ink/70 group-hover:text-paper/70 transition-colors">
                      {s.desc}
                    </p>
                    <p className="mt-3 font-jp text-[11px] tracking-widest text-tone group-hover:text-verm transition-colors">
                      ⏱ {s.meta}
                    </p>
                  </div>

                  {/* capabilities */}
                  <div className="md:border-l-[3px] md:border-ink/15 md:pl-8 md:group-hover:border-paper/20">
                    <p className="font-jp text-[10px] tracking-[0.3em] text-tone group-hover:text-paper/50 transition-colors mb-3">
                      CONNECTOR · {s.kind.toUpperCase()}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.caps.map((c) => (
                        <span
                          key={c}
                          className="border-2 border-ink px-2.5 py-1 font-jp text-[10px] tracking-wider uppercase transition-colors group-hover:border-paper/50 group-hover:text-paper"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {/* hover edge accent */}
                <span className="absolute left-0 top-0 bottom-0 w-0 bg-verm transition-all duration-200 group-hover:w-2" aria-hidden />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
