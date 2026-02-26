import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function Login() {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();
  const [role, setRole] = useState("Admin");

  const handleLogin = () => {
    login(role);
    navigate(role === "Admin" ? "/admin" : "/researcher");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-cyan-500">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">
          ResearchOS Login
        </h2>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-3 rounded-lg mb-6"
        >
          <option>Admin</option>
          <option>Researcher</option>
        </select>

        <button
          onClick={handleLogin}
          className="w-full bg-primary text-white py-3 rounded-lg hover:opacity-90 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;