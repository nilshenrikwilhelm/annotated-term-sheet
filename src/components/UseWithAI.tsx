import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CONNECTOR_LIVE } from "@/lib/connector";

interface UseWithAIProps {
  /** One line on what gets copied. */
  text: string;
  /** Builds the full prompt at the moment of the click, so it always carries the founder's current numbers. */
  getPrompt: () => string;
}

/** Lets a founder carry their result into any AI assistant, and points to the connector for live access. */
export function UseWithAI({ text, getPrompt }: UseWithAIProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(getPrompt());
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div className="print-hide mt-4 rounded-2xl border border-neutral-950/12 bg-white p-4">
      <h2 className="text-sm font-semibold text-neutral-950">Take this to your AI assistant</h2>
      <p className="mt-1 text-sm leading-relaxed text-neutral-600">{text}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2.5">
        <Button variant="secondary" onClick={handleCopy}>
          {status === "copied" ? <Check size={15} /> : <Copy size={15} />}
          <span aria-live="polite">
            {status === "copied" ? "Copied, now paste it" : status === "failed" ? "Your browser blocked the copy" : "Copy for my AI"}
          </span>
        </Button>
        {CONNECTOR_LIVE && (
          <a
            href="https://mcp.theplaybook.tech"
            className="text-sm font-medium text-neutral-950 underline underline-offset-2 hover:text-neutral-600"
          >
            Or connect thePlaybook, included in the course →
          </a>
        )}
      </div>
    </div>
  );
}
