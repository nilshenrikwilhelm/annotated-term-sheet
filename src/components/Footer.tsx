interface FooterProps {
  note?: string;
}

const DEFAULT_NOTE = "For general understanding only, not legal advice. Always use an experienced startup lawyer on any real term sheet.";

export function Footer({ note = DEFAULT_NOTE }: FooterProps) {
  return (
    <footer className="mx-auto max-w-[720px] px-6 pb-16 pt-10 text-center">
      <p className="text-xs leading-relaxed text-neutral-600">{note}</p>
      <p className="mt-4 text-sm text-neutral-600">
        Another free tool from{" "}
        <a href="https://www.theplaybook.tech" className="font-medium underline underline-offset-2">
          thePlaybook
        </a>
      </p>
    </footer>
  );
}
