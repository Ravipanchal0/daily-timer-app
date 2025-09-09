import { useState } from "react";
import Button from "./Button";
import { FaMoon } from "react-icons/fa6";
import { MdOutlineWbSunny } from "react-icons/md";

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const handleThemeToggle = () => {
    document.documentElement.classList.toggle("dark");
    const mode = document.documentElement.classList.contains("dark");
    setIsDarkMode(mode);
  };

  return (
    <Button
      onClick={handleThemeToggle}
      className="dark:bg-slate-800 bg-slate-50 rounded-full size-10 p-2 flex justify-center items-center dark:hover:bg-slate-700 hover:bg-slate-300 transition-all duration-150 shadow-md dark:shadow-slate-700"
    >
      {isDarkMode ? (
        <MdOutlineWbSunny className="text-slate-100" size={22} />
      ) : (
        <FaMoon className="text-slate-700" size={22} />
      )}
    </Button>
  );
};

export default ThemeToggle;
