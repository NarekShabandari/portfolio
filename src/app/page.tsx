"use client";

import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/HeroSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto gap-16 flex flex-col items-center justify-center my-16">
      <HeroSection />

      <SkillsSection />

      <ContactSection />
    </main>
  );
}
