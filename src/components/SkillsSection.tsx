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
import { IoLogoCss3, IoLogoHtml5 } from "react-icons/io5";
import { RiNextjsLine } from "react-icons/ri";
import { SiTailwindcss } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

const SkillsSection = () => {
  return (
    <section className="mx-auto w-full flex items-center justify-center gap-5  flex-col">
      <div className="flex items-center justify-center w-full gap-12 -translate-x-7 ">
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <IoLogoHtml5 className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <IoLogoCss3 className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <SiTailwindcss className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <FaJsSquare className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <BiLogoTypescript className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <FaReact className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <RiNextjsLine className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <TbBrandReactNative className="text-accent -rotate-45 " size={32} />
        </div>
      </div>
      <div className="flex items-center justify-center w-full translate-x-7 gap-12">
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <FaNode className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <FaPhp className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <DiCodeigniter className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <AiOutlinePython className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <DiDjango className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <FaDocker className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <DiNginx className="text-accent -rotate-45 " size={32} />
        </div>
        <div className="flex items-center justify-center h-17 w-17 rotate-45 bg-surface rounded-xl ">
          <FaLinux className="text-accent -rotate-45 " size={32} />
        </div>
      </div>
    </section>
  );
};

export { SkillsSection };
