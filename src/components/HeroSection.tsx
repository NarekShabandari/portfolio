import Image from "next/image";
import { MdOutlineEmail } from "react-icons/md";

const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto w-full flex items-center justify-between gap-10 lg:justify-start mt-30 mb-30 lg:mb-40 flex-col lg:flex-row">
      <div className="relative p-2 rounded-xl items-center justify-between w-100 h-100 hidden lg:flex">
        <Image
          priority
          src={"/hero.webp"}
          width={400}
          height={400}
          alt="Narek Shabandari"
          className="rounded-4xl "
        />
      </div>
      <div className="w-full px-10 lg:px-2">
        <h1 className="text-primaryText text-3xl lg:text-4xl font-semibold">
          Crafting Digital Experiences
        </h1>
        <p className="text-accent lg:text-lg mt-10">
          I’m <span className="text-primaryText">Narek Shabandari</span>, a
          full-stack developer passionate about building modern, scalable, and
          user-focused applications. Blending clean design with robust code, I
          turn ideas into digital solutions that leave a lasting impact.
        </p>
        <a
          href="#contact"
          className="flex w-fit items-center justify-start gap-2 rounded-full hover:cursor-pointer lg:text-lg hover:bg-surfaceHover bg-transparent border border-accent  px-4 py-1 mt-6 text-primaryText"
        >
          <MdOutlineEmail />
          Get in touch
        </a>
      </div>
    </section>
  );
};

export { HeroSection };
