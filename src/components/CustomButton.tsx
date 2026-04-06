import { ButtonHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";

import { twMerge } from "tailwind-merge";

interface CustomButtonProps extends DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> {
  children?: ReactNode | string;
}

const CustomButton = ({ children, className, ...rest }: CustomButtonProps) => {
  return (
    <button
      type="button"
      className={twMerge(
        "min-h-10 w-full rounded-lg text-onPrimaryText font-semibold bg-accent hover:bg-accentHover cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
};

export { CustomButton };
