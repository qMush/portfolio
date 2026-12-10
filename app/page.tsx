import Hero from "@/components/Hero";
import Works from "@/components/Works";
import FloatingCta from "@/components/FloatingCta";
import { Services, Process, About, Contact } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <Works />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <FloatingCta />
    </>
  );
}
