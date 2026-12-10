import Hero from "@/components/Hero";
import Works from "@/components/Works";
import FloatingCta from "@/components/FloatingCta";
import { Services, Process, Contact } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <Works />
        <Services />
        <Process />
        <Contact />
      </main>
      <FloatingCta />
    </>
  );
}
