import type { Metadata } from "next";
import BriefForm from "@/components/BriefForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Анкета на сайт | ${site.name}`,
  description: "Ответьте на несколько вопросов о бизнесе, и я предложу, каким будет ваш сайт и сколько он стоит.",
  openGraph: {
    title: `Анкета на сайт | ${site.name}`,
    description: "5 минут на вопросы о вашем бизнесе, и я предложу, каким будет сайт.",
    images: ["/works/denta-desktop.webp"],
    locale: "ru_RU",
    type: "website",
  },
};

export default function BriefPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-line text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/2 right-[-10%] h-[60vmax] w-[60vmax] bg-[radial-gradient(circle,rgb(91_140_255/0.2),transparent_65%)]"
        />
        <header className="relative mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:h-20 sm:px-8">
          <a href="/" className="text-lg font-semibold tracking-[-0.02em]">
            {site.name}
          </a>
          <a href="/" className="text-[0.95rem] text-white/80 hover:text-white">
            ← На главную
          </a>
        </header>
        <div className="relative mx-auto max-w-[1240px] px-5 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-20">
          <h1 className="max-w-[14ch] text-[2.6rem] leading-[1] font-bold tracking-[-0.045em] sm:text-[4.5rem]">
            Анкета <span className="text-cobalt">на сайт</span>
          </h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-white/80">
            Пара минут о вашем бизнесе. В ответ — план сайта, цена и срок. Не знаете ответ — пропускайте.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
        <BriefForm />
      </div>
    </main>
  );
}
