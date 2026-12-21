import { TICKER_ITEMS } from "../data";
import { cn } from "../utils/cn";

export default function Ticker({ reverse, className }: { reverse?: boolean; className?: string }) {
  const row = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      className={cn(
        "marquee-hover relative overflow-hidden border-y-[3px] border-ink bg-ink text-paper py-3 select-none",
        className
      )}
      aria-hidden
    >
      <div className={cn("flex w-max items-center gap-8 pr-8", reverse ? "animate-marquee-rev" : "animate-marquee")}>
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-disp uppercase text-lg tracking-wide">{item}</span>
            <span className="text-verm font-jp text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
