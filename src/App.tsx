import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PlaybookBridge } from "@/components/PlaybookBridge";
import { UseWithAI } from "@/components/UseWithAI";
import { termSheetPrompt } from "@/lib/for-ai";
import { TermSheet } from "@/components/TermSheet";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="mx-auto max-w-[720px] px-6 pb-8 pt-4 text-center">
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-950 sm:text-5xl">
          The annotated term sheet
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-base text-neutral-950">
          A real seed term sheet, read the way someone on the other side of the table reads it. Tap any clause to
          see what it means, where a founder-friendly deal lands, and the version worth resisting.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-balance text-sm text-neutral-600">
          Modelled on the openly published byFounders seed term sheet, a genuinely founder-friendly benchmark. This
          explains what the terms mean so you can hold an informed conversation. It is not legal advice. Use an
          experienced startup lawyer on any real sheet.
        </p>
      </div>

      <main className="mx-auto max-w-[720px] px-6 pb-16">
        <TermSheet />
        <div className="mb-6">
          <UseWithAI
            text="Copies this whole guide with instructions. Paste it into your assistant, add your own term sheet, and get it read clause by clause."
            getPrompt={termSheetPrompt}
          />
        </div>
        <PlaybookBridge text="You know what the clauses mean. theProcess shows you which to fight for, and how." />
      </main>

      <Footer />
    </div>
  );
}

export default App;
