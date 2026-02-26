import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ResearcherDashboard from "./pages/ResearcherDashboard";
import Projects from "./pages/Projects";
import Researchers from "./pages/Researchers";
import Documents from "./pages/Documents";
import Milestones from "./pages/Milestones";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import ProtectedRoute from "./components/ProtectedRoute";
import AppProvider from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="Admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/researcher"
            element={
              <ProtectedRoute role="Researcher">
                <ResearcherDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/projects" element={<Projects />} />
          <Route path="/researchers" element={<Researchers />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/milestones" element={<Milestones />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;