import { FormEventHandler } from "react";
import { BsTelegram } from "react-icons/bs";
import { MdEmail, MdWhatsapp } from "react-icons/md";
import { CustomButton } from "./CustomButton";
import { CustomInput } from "./CustomInput";
import { CustomTextArea } from "./CustomTextArea";

const ContactSection = () => {
  const handleFormOnSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
  };

  return (
    <section className="my-12 max-w-[1024px] w-full mx-auto">
      <h2 className="text-primaryText text-[32px] font-bold text-center mb-8">
        Contact
      </h2>
      <div className="flex items-center justify-center gap-8 w-full">
        <div className="w-full flex flex-col items-start justify-start gap-4">
          <h3 className="text-primaryText font-semibold text-[20px]">
            Contact me
          </h3>
          <p className="text-secondaryText text-[16px]">
            Let’s build something amazing together. Whether it’s web
            development, collaboration, or just a chat, I’m only a message away.
          </p>
          <div className="flex flex-col justify-start items-start gap-5">
            <div className="flex items-center justify-start gap-4 cursor-pointer">
              <MdEmail size={32} fill="#c71c1c" />
              <span className="text-primaryText text-[14px]">
                narekshabandari01@gmail.com
              </span>
            </div>
            <div className="flex items-center justify-start gap-4 cursor-pointer">
              <BsTelegram size={32} fill="#24A1DE" />
              <span className="text-primaryText text-[14px]">@narek_shabandari</span>
            </div>
            <div className="flex items-center justify-start gap-4 cursor-pointer">
              <MdWhatsapp size={32} fill="#25D366" />
              <span className="text-primaryText text-[14px]">+374 44 979896</span>
            </div>
          </div>
        </div>

        <form
          className="w-full flex flex-col gap-4 items-start justify-start p-5 bg-surface rounded-[8px]"
          onSubmit={handleFormOnSubmit}
        >
          <CustomInput label="Name" htmlFor="Name" />
          <CustomInput label="Email" htmlFor="Email" />
          <CustomTextArea label="Message" htmlFor="Message" />
          <CustomButton>Send Message</CustomButton>
        </form>
      </div>
    </section>
  );
};

export { ContactSection };
