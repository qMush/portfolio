import Hero from "@/components/Hero";
import Works from "@/components/Works";
import { Services, Process, About, Contact } from "@/components/Sections";
import { site, whatsappLink } from "@/lib/site";

export default function Page() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="#" className="text-lg font-semibold tracking-[-0.02em]">
            {site.name}
          </a>
          <nav className="flex items-center gap-6 text-[0.95rem]">
            <a href="#works" className="hidden hover:text-accent-ink sm:inline">
              Работы
            </a>
            <a href="#services" className="hidden hover:text-accent-ink sm:inline">
              Услуги
            </a>
            <a href="#about" className="hidden hover:text-accent-ink sm:inline">
              Обо мне
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-4 py-2 font-medium text-white transition-colors hover:bg-accent"
            >
              Написать
            </a>
          </nav>
        </div>
      </header>
      <main>
        <Hero />
        <Works />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
    </>
  );
}
