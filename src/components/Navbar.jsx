import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function Navbar() {
  const { darkMode, setDarkMode, notifications } =
    useContext(AppContext);

  const [open, setOpen] = useState(false);

  return (
    <div className="h-16 bg-white dark:bg-slate-800 shadow flex items-center justify-between px-6 transition">
      <h2 className="font-semibold">ResearchOS</h2>

      <div className="flex items-center gap-6">
        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setOpen(!open)}>🔔</button>

          {open && (
            <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-slate-700 shadow-lg rounded-lg p-3 transition">
              {notifications.map((note, i) => (
                <div
                  key={i}
                  className="text-sm py-1 border-b dark:border-slate-600"
                >
                  {note}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 dark:text-white transition"
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>
    </div>
  );
}

export default Navbar;