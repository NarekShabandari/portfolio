import { DetailedHTMLProps, InputHTMLAttributes } from "react";

interface CustomInputProps extends DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> {
  label?: string;
  htmlFor?: string;
}

const CustomInput = ({ label, htmlFor, ...rest }: CustomInputProps) => {
  return (
    <div className="flex flex-col items-start justify-start gap-1 w-full">
      {label && (
        <label className="text-[14px] font-semibold" htmlFor={htmlFor}>
          {label}
        </label>
      )}
      <input
        className="rounded-lg border border-secondary/50 min-h-12 w-full text-[16px] bg-background px-4"
        id={htmlFor}
        name={htmlFor}
        type="text"
        {...rest}
      />
    </div>
  );
};

export { CustomInput };
