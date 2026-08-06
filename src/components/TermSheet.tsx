import { useMemo, useState } from "react";
import { Clause, CLAUSE_SECTIONS } from "@/data/clauses";
import { MarkerDot } from "@/components/MarkerDot";
import { cn } from "@/lib/utils";

const MARKER_LABEL: { marker: Clause["marker"]; label: string; hint: string }[] = [
  { marker: "fair", label: "Founder-standard", hint: "expected, fair" },
  { marker: "watch", label: "Watch", hint: "fine, but read it" },
  { marker: "resist", label: "Resist", hint: "push back here" },
];

export function TermSheet() {
  const allIds = useMemo(
    () => CLAUSE_SECTIONS.flatMap((section, si) => section.clauses.map((_, ci) => `${si}-${ci}`)),
    [],
  );
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const allOpen = allIds.length > 0 && allIds.every((id) => openIds.has(id));
  const clauseCount = allIds.length;

  function toggleRow(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setOpenIds(allOpen ? new Set() : new Set(allIds));
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-950 border-b border-neutral-950/10 py-3.5 text-[12.5px] text-neutral-600">
        {MARKER_LABEL.map((m) => (
          <span key={m.marker} className="inline-flex items-center gap-1.5">
            <MarkerDot marker={m.marker} />
            <b className="font-semibold text-neutral-950">{m.label}</b>&nbsp;{m.hint}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <span className="text-[12.5px] text-neutral-600">{clauseCount} clauses &middot; tap to annotate</span>
        <button
          onClick={toggleAll}
          className="border border-neutral-950 px-3.5 py-1.5 text-[12.5px] tracking-wide text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="mt-3.5 border-t border-neutral-950">
        {CLAUSE_SECTIONS.map((section, si) => (
          <div key={section.section}>
            <p className="pb-2 pt-6 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-neutral-600">
              {section.section}
            </p>
            {section.clauses.map((clause, ci) => {
              const id = `${si}-${ci}`;
              return <ClauseRow key={id} clause={clause} open={openIds.has(id)} onToggle={() => toggleRow(id)} />;
            })}
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-[62ch] border-t border-neutral-950 pt-5 text-[12.5px] leading-relaxed text-neutral-600">
        <b className="font-semibold text-neutral-950">How to use this.</b> When a real term sheet lands, read it
        clause by clause against this. The headline valuation is one line; the terms below are where the economics
        and the control actually sit. Fight the ones that matter, concede the ones that do not, and never trade
        back on structure what you won on the number. Then have a startup lawyer paper it.
      </p>
    </div>
  );
}

function ClauseRow({ clause, open, onToggle }: { clause: Clause; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-neutral-950/10">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-3.5 py-4 text-left"
      >
        <MarkerDot marker={clause.marker} className="relative top-[5px]" />
        <span>
          <span className="text-base font-semibold tracking-tight text-neutral-950 group-hover:underline group-hover:underline-offset-[3px]">
            {clause.term}
          </span>
          <span className="mt-1 block text-[13px] font-normal leading-snug text-neutral-600">{clause.quote}</span>
        </span>
        <span
          className={cn(
            "relative top-0.5 select-none text-[13px] text-neutral-600 transition-transform",
            open && "rotate-90",
          )}
          aria-hidden="true"
        >
          &rsaquo;
        </span>
      </button>

      <div className={cn("grid transition-[grid-template-rows] duration-[240ms] ease-in-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="py-0.5 pb-[22px] pl-0.5 sm:pl-[37px]">
            <p className="mb-4 max-w-[60ch] text-[15px] text-neutral-950">{clause.read}</p>

            <div className="grid grid-cols-1 border border-neutral-950/10 sm:grid-cols-2">
              <div className="border-b border-neutral-950/10 p-3.5 sm:border-b-0 sm:border-r">
                <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-neutral-600">
                  Founder-standard
                </h4>
                <p className="text-[13.5px] leading-snug text-neutral-950">{clause.std}</p>
              </div>
              <div className="bg-neutral-950/[0.04] p-3.5">
                <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-neutral-600">
                  Version to resist
                </h4>
                <p className="text-[13.5px] leading-snug text-neutral-950">{clause.resist}</p>
              </div>
            </div>

            {clause.note && (
              <p className="mt-3.5 max-w-[60ch] text-[13px] text-neutral-600">
                <b className="font-semibold text-neutral-950">Read:</b> {clause.note}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
