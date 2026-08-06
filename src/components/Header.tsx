export function Header() {
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
      <a href="https://www.theplaybook.tech" className="text-xl font-semibold italic tracking-tight text-neutral-950">
        thePlaybook
      </a>
      <a href="https://www.theplaybook.tech" className="text-sm text-neutral-600 hover:text-neutral-950">
        ← Back to thePlaybook
      </a>
    </header>
  );
}
