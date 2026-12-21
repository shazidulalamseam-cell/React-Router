import { useState, useEffect } from "react";

export default function ThemeButton() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label="Toggle theme"
      className={`fixed top-4 right-4 z-30 h-8 w-16 items-center rounded-full px-1 transition-colors duration-300 ${
        dark ? "bg-neutral-700" : "bg-neutral-300"
      }`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm shadow-md transition-transform duration-300 ${
          dark ? "translate-x-8" : "translate-x-0"
        }`}
      >
        {dark ? "🌙" : "☀️"}
      </span>
    </button>
  );
}