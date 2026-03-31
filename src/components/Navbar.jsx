import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.remove("dark");
      setDark(false);
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDark(!dark);
  };

  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold text-blue-500">Cyber Security</h1>

      <div className="flex items-center gap-6">
        <a href="/" className="hover:text-blue-400">
          Home
        </a>
        <a href="/login" className="hover:text-blue-400">
          Login
        </a>

        {/* Toggle Button */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full transition bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
          aria-label="Toggle dark mode">
          <Sun
            className={`w-5 h-5 text-yellow-500 transition ${dark ? "opacity-20" : "opacity-100"}`}
          />
          <Moon
            className={`w-5 h-5 text-sky-300 transition ${dark ? "opacity-100" : "opacity-20"}`}
          />
          <span className="sr-only">Toggle dark mode</span>
        </button>
      </div>
    </div>
  );
}
