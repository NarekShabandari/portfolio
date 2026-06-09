import { motion } from "framer-motion";
import { useState } from "react";
import { BsTelegram } from "react-icons/bs";
import { MdCheck, MdEmail } from "react-icons/md";
import { CustomButton } from "./CustomButton";
import { CustomInput } from "./CustomInput";
import { CustomTextArea } from "./CustomTextArea";

const ContactSection = () => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText("narekshabandari01@gmail.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleFormOnSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const name = (form.elements.namedItem("from_name") as HTMLInputElement)
      .value;
    const email = (form.elements.namedItem("from_email") as HTMLInputElement)
      .value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)
      .value;

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    window.open(
      `mailto:narekshabandari01@gmail.com?subject=Portfolio&body=${body}`,
      "_blank",
    );
  };

  return (
    <motion.section
      className="max-w-7xl mx-auto min-h-100 w-full mt-10 lg:mt-15 mb-15 px-10 lg:px-2"
      id="contact"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div
        className={`fixed top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-surface text-onPrimaryText text-sm px-4 py-2 rounded-full shadow-lg transition-all duration-300 z-50 ${
          isCopied
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <MdCheck size={16} className="text-green-400" />
        Copied to clipboard!
      </div>
      <div className="flex items-start justify-center gap-8 w-full">
        <div className="w-full flex flex-col items-start justify-start gap-4">
          <h2 className="text-3xl lg:text-4xl text-primaryText mb-5">
            Contact Me
          </h2>
          <p className="text-secondaryText lg:text-lg mb-5">
            Let’s build something amazing together. Whether it’s web
            development, collaboration, or just a chat, I’m only a message away.
          </p>
          <div className="flex flex-col justify-start items-start gap-5">
            <div
              className="flex items-center border border-secondary/50 px-5 py-2 rounded-full justify-start gap-4 cursor-pointer hover:bg-surfaceHover"
              onClick={handleCopy}
            >
              <MdEmail size={32} fill="#c71c1c" />
              <span className="text-primaryText text-sm lg:text-md">
                narekshabandari01@gmail.com
              </span>
            </div>
            <div
              className="flex items-center justify-start border border-secondary/50 px-5 py-2 rounded-full gap-4 cursor-pointer hover:bg-surfaceHover"
              onClick={() =>
                window.open("https://t.me/narek_shabandari", "_blank")
              }
            >
              <BsTelegram size={32} fill="#24A1DE" />
              <span className="text-primaryText text-sm lg:text-md">
                @narek_shabandari
              </span>
            </div>
            {/* <div className="flex items-center justify-start border border-secondary/50 px-5 py-2 rounded-full gap-4 cursor-pointer">
              <MdWhatsapp size={32} fill="#25D366" />
              <span className="text-primaryText ">+374 44 979896</span>
            </div> */}
          </div>
        </div>

        <form
          className="w-full flex-col gap-4 items-start justify-start p-5 bg-surface rounded-lg border border-secondary/50 hidden lg:flex "
          onSubmit={handleFormOnSubmit}
        >
          <CustomInput label="Name" htmlFor="Name" name="from_name" />
          <CustomInput label="Email" htmlFor="Email" name="from_email" />
          <CustomTextArea label="Message" htmlFor="Message" name="message" />
          <CustomButton type="submit">Send Message</CustomButton>
        </form>
      </div>
    </motion.section>
  );
};

export { ContactSection };
