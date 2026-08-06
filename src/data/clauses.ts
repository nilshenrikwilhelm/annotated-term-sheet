/**
 * Term-sheet clause content, verbatim from the source file. Do not edit the
 * wording, benchmark values, markers, or the disclaimer, this is content,
 * not chrome, see the repo README for the reconciled-to-design-system
 * styling pass this data was ported for.
 */
export type ClauseMarker = "fair" | "watch" | "resist";

export interface Clause {
  term: string;
  marker: ClauseMarker;
  quote: string;
  read: string;
  std: string;
  resist: string;
  note: string;
}

export interface ClauseSection {
  section: string;
  clauses: Clause[];
}

export const CLAUSE_SECTIONS: ClauseSection[] = [
  {
    section: "The money",
    clauses: [
      {
        term: "Pre-money vs post-money valuation",
        marker: "watch",
        quote: "“…based on a [pre-money] [post-money] valuation of EUR [•] million, fully diluted.”",
        read: "Pre-money is what the company is worth before the new cash goes in; post-money is pre-money plus the round. On a fully-diluted basis it also counts the option pool and any converting SAFEs, which quietly lowers your effective price. The single most common place founders misread their own dilution.",
        std: "Number stated clearly as pre- or post-, and you know the ownership each implies.",
        resist: "“Fully diluted post-money” with a large new pool folded in, so you own far less than the headline suggests.",
        note: "Always convert the quoted number into the exact ownership percentage before you react to it.",
      },
      {
        term: "The option pool (ESOP)",
        marker: "resist",
        quote: "“The company shall have an ESOP pool in place before the round equal to [•]% of post-money (fully diluted).”",
        read: "The employee option pool. It matters enormously who it dilutes. If the pool is created out of the pre-money, it comes entirely from the founders, not shared with the incoming investor. This is the quietest, most expensive term on most seed sheets.",
        std: "A pool sized to your real 12–18 month hiring plan (often ~10%), and a conversation about whose ownership it comes from.",
        resist: "An oversized pool (15–20%) carved wholly from pre-money to pad the investor's effective ownership while the headline valuation stays high.",
        note: "A high valuation with a big pre-money pool can leave you owning less than a lower valuation with a small one. Do that maths.",
      },
    ],
  },
  {
    section: "Downside protection",
    clauses: [
      {
        term: "Liquidation preference",
        marker: "watch",
        quote: "“New shares… same rights and privileges as previous investors, including any preference rights.”",
        read: "Who gets paid first, and how much, when the company is sold. A 1x non-participating preference means the investor takes back their money before founders, then converts to their ownership share for the rest. It only bites in a modest exit; in a big one it is irrelevant.",
        std: "1x non-participating. The byFounders benchmark takes no preference at all and only common shares, which is as founder-friendly as it gets.",
        resist: "Anything above 1x, or a participating preference (they take their money back AND their share of the rest, double-dipping).",
        note: "In a weak exit, a heavy preference can mean the investors are made whole and the founders get almost nothing.",
      },
      {
        term: "Anti-dilution",
        marker: "resist",
        quote: "(Often unstated in founder-friendly sheets; look for “price-based anti-dilution” or “ratchet”.)",
        read: "Protects the investor if you later raise at a lower price by retroactively repricing their shares, which dilutes you further at the worst possible moment. Broad-based weighted average is the mild, common form. A full ratchet is punitive.",
        std: "None (byFounders takes none), or broad-based weighted average if present.",
        resist: "A full ratchet, which reprices all their shares to the new low price and can devastate founder ownership in a down round.",
        note: "You are least able to absorb this exactly when it triggers, in a down round. Resist the ratchet.",
      },
    ],
  },
  {
    section: "Control",
    clauses: [
      {
        term: "Board composition",
        marker: "resist",
        quote: "“You shall appoint the majority of board members; we shall appoint one member and a non-voting observer.”",
        read: "Who controls the board controls the big decisions and, ultimately, whether you keep your job. At seed, founder control of the board is the norm and worth protecting hard. Board control matters more than almost any economic term.",
        std: "Founders hold the board majority through seed and Series A. One investor seat is normal.",
        resist: "Investor control of the board at seed, or a structure where an independent seat effectively hands them control.",
        note: "Composition should reflect the skills the company needs, not the shares held. Founder majority is the founder-friendly standard.",
      },
      {
        term: "Material decisions / veto rights",
        marker: "watch",
        quote: "“A few but material non-operational decisions shall be subject to consent from us.”",
        read: "The list of things you cannot do without investor sign-off: selling the company, raising new money, changing share terms, big borrowings. A short, sensible list is standard. The danger is a long list that reaches into how you run the company day to day.",
        std: "A short catalogue limited to genuinely trajectory-changing, non-operational decisions.",
        resist: "A long veto list that gives the investor consent rights over ordinary operating decisions like hiring or budget.",
        note: "Read the whole list. Consent rights over operations are control by another name.",
      },
      {
        term: "Information rights",
        marker: "fair",
        quote: "“We need certain basic KPIs about the company on a monthly basis.”",
        read: "Your obligation to report numbers to investors, usually monthly. Entirely standard and reasonable; investors need to know how their money is doing. This is the update-email discipline made contractual.",
        std: "Regular (usually monthly) reporting of core KPIs and financials.",
        resist: "Rarely a fight. Just make sure the cadence and detail are ones you can actually sustain.",
        note: "Reporting cleanly and on time is also a signal you run a tight company. Treat it as a habit, not a chore.",
      },
    ],
  },
  {
    section: "Founders' shares",
    clauses: [
      {
        term: "Founder vesting / key-man",
        marker: "fair",
        quote: "“Founders' shares vest over 48 months with a 1-year cliff.”",
        read: "Yes, you re-vest your own shares. Surprising to first-timers, but standard and actually in your favour: it protects the founders who stay if one leaves early, and it removes “dead equity” that would spook the next round. Unvested shares are bought back if a founder departs.",
        std: "48-month vesting, 12-month cliff. Good-leaver vs bad-leaver treatment defined fairly.",
        resist: "Vesting restarting from zero with no credit for time already served, or punitive bad-leaver definitions that class ordinary departures as “bad”.",
        note: "Have the leaver terms drafted while the co-founder relationship is good. It is far harder to negotiate once it sours.",
      },
      {
        term: "Founder lock-up",
        marker: "fair",
        quote: "“Founders shall not sell or transfer shares for 48 months from closing.”",
        read: "You cannot sell your own shares for a set period, aligning you with the company's long-term outcome. Standard and reasonable at seed. Secondary sales, taking some money off the table, come later and by consent.",
        std: "A multi-year lock-up tied to the vesting period.",
        resist: "Rarely worth fighting at seed. Note it, and revisit secondary rights at later rounds.",
        note: "",
      },
    ],
  },
  {
    section: "Exit and transfer",
    clauses: [
      {
        term: "Drag-along",
        marker: "watch",
        quote: "“A qualified majority… shall have the right to require other shareholders to sell on the same terms.”",
        read: "Lets a majority force a sale, dragging reluctant shareholders along so a deal is not blocked by a single hold-out. Useful and standard. What matters is the threshold that triggers it and who must be in the majority.",
        std: "Triggered by a qualified majority that includes founders, so you cannot be dragged into a sale you oppose alone.",
        resist: "A drag triggered by the investors alone, letting them force a sale over founder objection.",
        note: "The trigger threshold is the whole game here. Read who has to agree before a drag can fire.",
      },
      {
        term: "Right of first refusal / tag-along",
        marker: "fair",
        quote: "“Transfers subject to a right of first refusal… all shareholders entitled to participate in a sale on the same terms.”",
        read: "ROFR lets existing shareholders buy shares before an outside party; tag-along lets minority holders join a sale on the same terms. Both are standard and largely protective of everyone, including you.",
        std: "Customary ROFR and tag-along with normal exemptions.",
        resist: "Rarely a fight. Standard machinery.",
        note: "",
      },
      {
        term: "Pro-rata rights",
        marker: "fair",
        quote: "“We expect to be offered, at minimum, our pro-rata part of future financing rounds.”",
        read: "The investor's right to invest again in future rounds to maintain their ownership percentage. Standard, and usually a good sign: it means they want to keep backing you. It only constrains you if pro-rata claims crowd out room for new investors later.",
        std: "Standard pro-rata for the lead and major investors.",
        resist: "“Super pro-rata” rights letting an early investor take an outsized share of later rounds and squeeze out new ones.",
        note: "A supportive investor exercising pro-rata is a feature. Just keep enough room in later rounds for the new money you will want.",
      },
    ],
  },
  {
    section: "The fine print that still bites",
    clauses: [
      {
        term: "Exclusivity / no-shop",
        marker: "watch",
        quote: "“Exclusivity period of 4 weeks… you shall not solicit or enter discussions with other investors.”",
        read: "Once you sign the term sheet, you stop talking to other investors for a set window while this deal is papered. Binding even though most of the term sheet is not. It hands you leverage away, so the length matters.",
        std: "A short, defined window (e.g. 3–4 weeks) with a clear end date.",
        resist: "A long or open-ended exclusivity that lets the deal drift while you are contractually unable to run any other process.",
        note: "Signing starts a clock during which you have no alternatives. Keep the window tight and dated.",
      },
      {
        term: "Redemption rights",
        marker: "resist",
        quote: "“We have the right to sell our shares back to you…” (benchmark version: at EUR 1, i.e. symbolic).",
        read: "A right for the investor to force the company to buy their shares back, potentially draining cash the company needs. In founder-friendly sheets this is symbolic or absent. In aggressive ones it is a real cash obligation on a timer.",
        std: "Absent, or nominal/symbolic as in the byFounders benchmark.",
        resist: "A real redemption right that lets an investor demand their money back in cash after a few years, a debt-like claim on a company that needs the cash to grow.",
        note: "A hard redemption right turns equity into something closer to a loan. Treat it as a serious flag.",
      },
      {
        term: "Warranties & indemnification",
        marker: "watch",
        quote: "“The company shall provide a few but important warranties… (benchmark: no personal founder indemnification).”",
        read: "Warranties are your formal statements that things are as you claim (you own the IP, you comply with laws). The key question is whether a breach falls on the company or on you personally. Founder-friendly sheets keep it at company level and “to your knowledge”.",
        std: "Company-level warranties, given “to the founders' knowledge”, with no personal indemnification.",
        resist: "Personal founder indemnification, putting your own assets on the line for a breach of warranty.",
        note: "“To my knowledge” and “company, not founder, liable” are the phrases that protect you here.",
      },
    ],
  },
];
