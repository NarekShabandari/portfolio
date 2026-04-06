import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="mx-auto min-h-100 w-full flex items-center justify-between max-w-5xl">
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
          I’m Narek, a full-stack developer passionate about building modern,
          scalable, and user-focused applications. Blending clean design with
          robust code, I turn ideas into digital solutions that leave a lasting
          impact.
        </p>
      </div>
    </section>
  );
};

export { HeroSection };
