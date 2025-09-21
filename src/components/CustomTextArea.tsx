import { DetailedHTMLProps, TextareaHTMLAttributes } from "react";

interface CustomTextAreaProps
  extends DetailedHTMLProps<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    HTMLTextAreaElement
  > {
  label?: string;
  htmlFor?: string;
}

const CustomTextArea = ({ label, htmlFor, ...rest }: CustomTextAreaProps) => {
  return (
    <div className="flex flex-col items-start justify-start gap-1 w-full">
      {label && (
        <label className="text-[14px] font-semibold" htmlFor={htmlFor}>
          {label}
        </label>
      )}
      <textarea
        className="rounded-[8px]  w-full text-[16px] bg-background p-4 min-h-[160px] resize-none"
        id={htmlFor}
        name={htmlFor}
        {...rest}
      />
    </div>
  );
};

export { CustomTextArea };
