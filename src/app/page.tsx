"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";

export default function Home() {
  const { theme, setTheme } = useTheme();

  const themeChangeHandler = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="bg-background">
      <header className=" w-full h-12 bg-surface flex justify-center items-center">
        <div className="max-w-7xl w-full h-full flex items-center justify-center gap-6">
          <nav className="h-full">
            <ul className="w-full h-full flex items-center justify-center gap-6">
              <li className="text-text hover:text-primaryAccent cursor-pointer">
                Home
              </li>
              <li className="text-text hover:text-primaryAccent cursor-pointer">
                Services
              </li>
              <li className="text-text hover:text-primaryAccent cursor-pointer">
                Projects
              </li>
              <li className="text-text hover:text-primaryAccent cursor-pointer">
                Contact
              </li>
            </ul>
          </nav>
          <button className="w-6 h-6" onClick={themeChangeHandler}>
            {theme === "dark" ? (
              <SunIcon className="text-text hover:text-primaryAccent cursor-pointer dark:red" />
            ) : (
              <MoonIcon className="text-text hover:text-primaryAccent cursor-pointer  dark:red" />
            )}
          </button>
        </div>
      </header>
      <main></main>
      <footer></footer>
    </div>
  );
}
