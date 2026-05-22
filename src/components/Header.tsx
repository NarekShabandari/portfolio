"use client";
import { useTheme } from "next-themes";
import { IoMoonSharp } from "react-icons/io5";
import { MdOutlineWbSunny } from "react-icons/md";

const Header = () => {
  const { theme, setTheme } = useTheme();

  const themeChangeHandler = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header className=" w-full h-12 bg-background border-b border-secondary/20 flex justify-center items-center">
      <div className="max-w-7xl w-full h-full flex items-center justify-between gap-6">
        <div className="flex items-center justify-start flex-1 ">
          <div className="w-2 h-2 bg-secondary rounded-full shadow-md shadow-secondary"></div>
          <a href="#" className="text-primaryText font-bold  ml-2">
            Narek <span className="text-accent">Shabandari</span>
          </a>
        </div>
        <nav className="h-full flex-1 ">
          <ul className="w-full h-full flex items-center justify-center gap-6">
            <li className="text-accent hover:text-primaryText cursor-pointer">
              About
            </li>
            <li className="text-accent hover:text-primaryText cursor-pointer">
              Skills
            </li>
            <li className="text-accent hover:text-primaryText cursor-pointer">
              Experience
            </li>
            <li className="text-accent hover:text-primaryText cursor-pointer">
              Contact
            </li>
          </ul>
        </nav>
        <button
          className="w-6 h-6 flex-1 flex justify-end items-center"
          onClick={themeChangeHandler}
        >
          {theme === "light" ? (
            <IoMoonSharp className="text-accent hover:text-primaryText cursor-pointer" />
          ) : (
            <MdOutlineWbSunny className="text-secondary hover:text-primaryText cursor-pointer" />
          )}
        </button>
      </div>
    </header>
  );
};

export { Header };
