import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import About from "@/components/About";
import Anketa from "@/components/Anketa";
import FloatingCta from "@/components/FloatingCta";
import { RevealObserver } from "@/components/Reveal";
import { Contact, Prices, Process } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Works />
        <About />
        <Prices />
        <Process />
        <Anketa />
        <Contact />
      </main>
      <FloatingCta />
      <RevealObserver />
    </>
  );
}
