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
    <header className=" w-full h-12 bg-surface flex justify-center items-center">
      <div className="max-w-7xl w-full h-full flex items-center justify-center gap-6">
        <nav className="h-full">
          <ul className="w-full h-full flex items-center justify-center gap-6">
            <li className="text-accent hover:text-primaryText cursor-pointer">
              Home
            </li>
            <li className="text-accent hover:text-primaryText cursor-pointer">
              Services
            </li>
            <li className="text-accent hover:text-primaryText cursor-pointer">
              Projects
            </li>
            <li className="text-accent hover:text-primaryText cursor-pointer">
              Contact
            </li>
          </ul>
        </nav>
        <button className="w-6 h-6" onClick={themeChangeHandler}>
          {theme === "dark" ? (
            <MdOutlineWbSunny className="text-accent hover:text-primaryText cursor-pointer" />
          ) : (
            <IoMoonSharp className="text-accent hover:text-primaryText cursor-pointer" />
          )}
        </button>
      </div>
    </header>
  );
};

export { Header };
