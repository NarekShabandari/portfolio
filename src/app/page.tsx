"use client";

import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { SkillsSection } from "@/components/SkillsSection";
import { motion } from "framer-motion";
import { ThemeProvider } from "next-themes";

export default function Home() {
  return (
    <ThemeProvider attribute="class">
      <div className="bg-background">
        <Header />
        <main className=" mx-auto gap-16 flex flex-col items-center justify-center ">
          <motion.div
            className="lg:min-h-[calc(100vh-48px)] overflow-hidden w-full mb-10 lg:mb-0"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <HeroSection />

            <SkillsSection />
          </motion.div>

          <AboutSection />

          <ExperienceSection />

          <ContactSection />
        </main>
      </div>
    </ThemeProvider>
  );
}
