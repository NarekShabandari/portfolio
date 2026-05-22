"use client";

import { HeroSection } from "@/components/HeroSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <main className=" mx-auto gap-16 flex flex-col items-center justify-center my-16">
      <HeroSection />

      <SkillsSection />

      {/* <ContactSection /> */}
    </main>
  );
}
