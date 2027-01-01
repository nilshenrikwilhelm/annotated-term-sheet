import { CLAUSE_SECTIONS } from "@/data/clauses";

const STANCE = { fair: "Founder-standard", watch: "Watch", resist: "Resist" } as const;

export const clauseGuide = CLAUSE_SECTIONS.map((s) =>
  `## ${s.section}\n\n` +
  s.clauses
    .map((c) => `### ${c.term} (${STANCE[c.marker]})\n- Typical wording: ${c.quote}\n- What it means: ${c.read}\n- Founder-standard: ${c.std}\n- Version to resist: ${c.resist}${c.note ? `\n- Note: ${c.note}` : ""}`)
    .join("\n\n"),
).join("\n\n");

export const termSheetPrompt = () => `I'm a founder with a term sheet to review. I'll paste or attach it next.

Compare it clause by clause with the guide below.
1. Work out the ownership I'd have left, including any new option pool, and show the sum.
2. List the terms to resist, most important first, with the wording I should ask for.
3. List anything the sheet doesn't say, as questions to ask. Don't guess.
4. Say what my lawyer should check.

The guide is modelled on the byFounders seed term sheet, so it is founder-friendly and European. This isn't legal advice.

# Annotated term sheet, by thePlaybook (https://terms.theplaybook.tech)

${clauseGuide}`;
