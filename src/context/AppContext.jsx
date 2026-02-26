import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

function AppProvider({ children }) {
  const [user, setUser] = useState(null);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const notifications = [
    "New Project Assigned",
    "Milestone Completed",
    "Report Generated",
  ];

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const login = (role) => setUser({ role });
  const logout = () => setUser(null);

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        darkMode,
        setDarkMode,
        sidebarOpen,
        setSidebarOpen,
        notifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;