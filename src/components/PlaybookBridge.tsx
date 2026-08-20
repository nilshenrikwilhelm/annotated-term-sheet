interface PlaybookBridgeProps {
  text: string;
}

/**
 * The closing note pointing from a free tool to the paid course. Appears
 * once, only after the founder has a result to bridge from, never on an
 * intro or empty state.
 */
export function PlaybookBridge({ text }: PlaybookBridgeProps) {
  return (
    <div className="mt-2 border-t border-neutral-950/10 pt-6">
      <p className="text-sm leading-relaxed text-neutral-600">
        {text}{" "}
        <a
          href="https://theplaybook.tech/gettheplaybook"
          className="font-medium text-neutral-950 underline underline-offset-2 hover:text-neutral-600"
        >
          Get thePlaybook →
        </a>
      </p>
    </div>
  );
}
