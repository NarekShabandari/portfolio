"use client";

import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <main className=" mx-auto gap-16 flex flex-col items-center justify-center ">
      <div className="lg:min-h-[calc(100vh-48px)] overflow-hidden w-full mb-10 lg:mb-0">
        <HeroSection />

        <SkillsSection />
      </div>

      <AboutSection />

      <ExperienceSection />

      <ContactSection />
    </main>
  );
}
