"use client";

import { ContactSection } from "@/components/ContactSection";
import { useTheme } from "next-themes";
import Image from "next/image";
import { AiOutlinePython } from "react-icons/ai";
import { BiLogoTypescript } from "react-icons/bi";
import { DiCodeigniter, DiDjango, DiNginx } from "react-icons/di";
import {
  FaDocker,
  FaJsSquare,
  FaLinux,
  FaNode,
  FaPhp,
  FaReact,
} from "react-icons/fa";
import { IoLogoCss3, IoLogoHtml5, IoMoonSharp } from "react-icons/io5";
import { MdOutlineWbSunny } from "react-icons/md";
import { RiNextjsLine } from "react-icons/ri";
import { SiTailwindcss } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

export default function Home() {
  const { theme, setTheme } = useTheme();

  const themeChangeHandler = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="bg-background">
      <header className=" w-full h-12 bg-surface flex justify-center items-center">
        <div className="max-w-7xl w-full h-full flex items-center justify-center gap-6">
          <nav className="h-full">
            <ul className="w-full h-full flex items-center justify-center gap-6">
              <li className="text-accent hover:text-primaryText cursor-pointer">
                Home
              </li>
              <li className="text-accent hover:text-primaryText cursor-pointer">
                Services
              </li>
              <li className="text-accent hover:text-primaryText cursor-pointer">
                Projects
              </li>
              <li className="text-accent hover:text-primaryText cursor-pointer">
                Contact
              </li>
            </ul>
          </nav>
          <button className="w-6 h-6" onClick={themeChangeHandler}>
            {theme === "dark" ? (
              <MdOutlineWbSunny className="text-accent hover:text-primaryText cursor-pointer" />
            ) : (
              <IoMoonSharp className="text-accent hover:text-primaryText cursor-pointer" />
            )}
          </button>
        </div>
      </header>
      <main className="">
        <section className="mx-auto max-w-[1440px] min-h-[400px] w-full flex items-center justify-center  mt-16">
          <div className="relative p-2 rounded-xl w-full flex items-center justify-center">
            <Image
              src={"/hero.webp"}
              width={400}
              height={400}
              alt="Narek Shabandari"
              className="rounded-xl"
            />
          </div>
          <div className="w-full">
            <h1 className="text-accent text-xl font-semibold">
              Crafting Digital Experiences with Elegance and Precision
            </h1>
            <p className="text-accent ">
              I’m Narek, a full-stack developer passionate about building
              modern, scalable, and user-focused applications. Blending clean
              design with robust code, I turn ideas into digital solutions that
              leave a lasting impact.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-[1440px]  w-full mt-16 flex items-center justify-center gap-12  flex-col">
          <div className="flex items-center justify-center gap-12">
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <IoLogoHtml5 className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <IoLogoCss3 className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <SiTailwindcss className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <FaJsSquare className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <BiLogoTypescript className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <FaReact className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <RiNextjsLine className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <TbBrandReactNative
                className="text-accent -rotate-45 "
                size={32}
              />
            </div>
          </div>
          <div className="flex items-center justify-center gap-12">
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <FaNode className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <FaPhp className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <DiCodeigniter className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <AiOutlinePython className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <DiDjango className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <FaDocker className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <DiNginx className="text-accent -rotate-45 " size={32} />
            </div>
            <div className="flex items-center justify-center h-[68px] w-[68px] rotate-45 bg-surface rounded-xl ">
              <FaLinux className="text-accent -rotate-45 " size={32} />
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <footer></footer>
    </div>
  );
}
