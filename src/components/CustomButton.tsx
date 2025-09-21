import { ButtonHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";

interface CustomButtonProps
  extends DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  children?: ReactNode | string;
}

const CustomButton = ({ children, ...rest }: CustomButtonProps) => {
  return (
    <button
      type="button"
      className="min-h-10 w-full rounded-[8px] text-primaryText font-semibold bg-accent hover:bg-accentHover cursor-pointer"
      {...rest}
    >
      {children}
    </button>
  );
};

export { CustomButton };
