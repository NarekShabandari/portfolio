import { motion } from "framer-motion";
import Link from "next/link";

const ExperienceSection = () => {
  return (
    <motion.section
      className="max-w-7xl mx-auto min-h-100 w-full px-10 lg:px-2"
      id="experience"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl lg:text-4xl text-primaryText mb-10">
        Experience
      </h2>

      <ol className="border-s ps-10 lg:ps-10 lg:pe-10 border-accent/50 w-full">
        <li className="w-full mb-5 relative">
          <span className="absolute -left-11 top-2 w-2 h-2 rounded-full bg-secondary"></span>
          <span className="text-secondary mb-2">2025-2026</span>
          <h3 className="text-xl lg:text-2xl text-primaryText ">
            Frontend Team Lead
          </h3>
          <Link
            className="text-accent hover:text-secondary mb-5"
            href="https://ariomex.com/en"
          >
            Private Company
          </Link>
          <p className="mb-2 lg:text-lg lg:max-w-3/4">
            Lead a team of 5 engineers. Own architecture for a multi-tenant
            React/Next.js platform serving 120k+ users. Set technical direction,
            run code reviews, mentor junior-level devs.
          </p>
          <div className=" flex items-center justify-start gap-5 flex-wrap">
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md ">
              Leadership
            </span>
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit    text-sm lg:text-md">
              Architecture
            </span>
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md   ">
              Nextjs
            </span>
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit    text-sm lg:text-md">
              React
            </span>
          </div>
        </li>
        <li className="w-full mb-5 relative">
          <span className="absolute -left-11 top-2 w-2 h-2 rounded-full bg-secondary"></span>

          <span className="text-secondary mb-2">2024-2026</span>
          <h3 className="text-xl lg:text-2xl text-primaryText ">
            Full-Stack Engineer (cross-functional)
          </h3>
          <Link
            className="text-accent hover:text-secondary mb-5"
            href="https://ariomex.com/en"
          >
            Private Company
          </Link>
          <p className="mb-2 lg:text-lg lg:max-w-3/4">
            Expanded into the backend stack — Node/PHP Codeigniter services.
            Designed database, shipped Docker/Nginx deploys on Linux.
          </p>
          <div className=" flex items-center justify-start gap-5 flex-wrap">
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md">
              Nodejs
            </span>
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md">
              PHP Codeigniter
            </span>
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md">
              MySQL
            </span>
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md">
              Docker
            </span>
          </div>
        </li>
        <li className="w-full mb-5 relative">
          <span className="absolute -left-11 top-2 w-2 h-2 rounded-full bg-secondary"></span>

          <span className="text-secondary mb-2">2024-2026</span>
          <h3 className="text-xl lg:text-2xl text-primaryText ">
            Mid Level Frontend Engineer
          </h3>
          <Link
            className="text-accent hover:text-secondary mb-5"
            href="https://ariomex.com/en"
          >
            Private Company
          </Link>
          <p className="mb-2 lg:text-lg lg:max-w-3/4">
            Contributed to the development of a multi-tenant SaaS platform,
            focusing on improving performance and user interface. Participated
            in code reviews and mentored junior developers.
          </p>
          <div className=" flex items-center justify-start gap-5 flex-wrap">
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md">
              Nextjs
            </span>
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md">
              React
            </span>
          </div>
        </li>
        <li className="w-full mb-5 relative">
          <span className="absolute -left-11 top-2 w-2 h-2 rounded-full bg-secondary"></span>

          <span className="text-secondary mb-2">2022-2024</span>
          <h3 className="text-xl lg:text-2xl text-primaryText">
            Junior Frontend Developer
          </h3>
          <Link
            className="text-accent hover:text-secondary mb-5"
            href="https://ariomex.com/en"
          >
            Private Company
          </Link>
          <p className="mb-2 lg:text-lg lg:max-w-3/4">
            Assisted in the development of web applications using modern
            JavaScript frameworks. Gained experience in responsive design and
            cross-browser compatibility.
          </p>
          <div className=" flex items-center justify-start gap-5 flex-wrap">
            <span className="rounded-full w-fit py-1 px-3 border border-accent text-accent min-w-fit  text-sm lg:text-md">
              React
            </span>
          </div>
        </li>
      </ol>
    </motion.section>
  );
};

export { ExperienceSection };
