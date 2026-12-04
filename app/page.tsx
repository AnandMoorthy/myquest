import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Contact } from "@/components/sections/Contact";
import { DualPaths } from "@/components/sections/DualPaths";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Moments } from "@/components/sections/Moments";
import { QuestTypes } from "@/components/sections/QuestTypes";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DualPaths />
        <HowItWorks />
        <Moments />
        <QuestTypes />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
