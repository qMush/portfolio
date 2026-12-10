import type { Metadata } from "next";
import BriefForm from "@/components/BriefForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Бриф на сайт | ${site.name}`,
  description: "Ответьте на несколько вопросов о бизнесе, и я предложу, каким будет ваш сайт и сколько он стоит.",
  openGraph: {
    title: `Бриф на сайт | ${site.name}`,
    description: "5 минут на вопросы о вашем бизнесе, и я предложу, каким будет сайт.",
    images: ["/works/denta-desktop.webp"],
    locale: "ru_RU",
    type: "website",
  },
};

export default function BriefPage() {
  return (
    <main>
      <section className="bg-cobalt text-white">
        <header className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:h-20 sm:px-8">
          <a href="/" className="text-lg font-semibold tracking-[-0.02em]">
            {site.name}
          </a>
          <a href="/" className="text-[0.95rem] text-white/80 hover:text-white">
            ← На главную
          </a>
        </header>
        <div className="mx-auto max-w-[1240px] px-5 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-20">
          <h1 className="max-w-[14ch] text-[2.6rem] leading-[1] font-bold tracking-[-0.045em] sm:text-[4.5rem]">
            Бриф на сайт
          </h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-white/80">
            Пара минут на вопросы о вашем бизнесе. По ответам я предложу, каким будет сайт, сколько
            он стоит и когда будет готов. Если на что-то нет ответа, просто пропустите.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
        <BriefForm />
      </div>
    </main>
  );
}
