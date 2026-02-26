import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Sidebar({ role }) {
  const { sidebarOpen, setSidebarOpen, logout } =
    useContext(AppContext);

  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", path: role === "Admin" ? "/admin" : "/researcher" },
    { name: "Projects", path: "/projects" },
    { name: "Researchers", path: "/researchers" },
    { name: "Documents", path: "/documents" },
    { name: "Milestones", path: "/milestones" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <div
      className={`${
        sidebarOpen ? "w-64" : "w-20"
      } bg-slate-900 text-white p-6 transition-all duration-300 flex flex-col`}
    >
      {/* Collapse Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="mb-8 bg-slate-800 p-2 rounded-lg"
      >
        ☰
      </button>

      {/* Navigation */}
      <nav className="flex flex-col gap-4">
        {links.map((link, i) => (
          <NavLink
            key={i}
            to={link.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded-xl transition ${
                isActive
                  ? "bg-primary"
                  : "hover:bg-slate-800"
              }`
            }
          >
            {sidebarOpen ? link.name : link.name[0]}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button
        onClick={() => {
          logout();
          navigate("/");
        }}
        className="mt-auto bg-red-500 py-2 rounded-xl hover:opacity-90 transition"
      >
        {sidebarOpen ? "Logout" : "L"}
      </button>
    </div>
  );
}

export default Sidebar;