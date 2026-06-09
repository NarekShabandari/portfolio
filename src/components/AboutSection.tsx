import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <motion.section
      className="max-w-7xl mx-auto mb-10 lg:mb-30 w-full px-10 lg:px-2"
      id="about"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl lg:text-4xl text-primaryText mb-10">About Me</h2>
      <p className=" lg:text-lg text-accent lg:leading-10">
        Versatile Full-Stack Developer with extensive experience building
        scalable web and mobile applications. Expert in the MERN stack and
        Next.js, with a strong focus on creating fluid user experiences using
        Framer Motion and Tailwind CSS. Proven ability to manage complex state
        with React Query and Context API, and a solid understanding of backend
        architecture using Node.js and PHP (CodeIgniter). Adept at deploying and
        managing environments with Docker, Nginx, and Linux.
      </p>
    </motion.section>
  );
};

export { AboutSection };
