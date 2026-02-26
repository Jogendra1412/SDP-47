import { useState, useEffect } from "react";

function useProjectStore() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("projects");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "AI Research",
            status: "Active",
            milestones: [
              { id: 1, title: "Literature Review", status: "Todo" },
              { id: 2, title: "Data Collection", status: "In Progress" },
            ],
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const addProject = (name) => {
    const newProject = {
      id: Date.now(),
      name,
      status: "Active",
      milestones: [],
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (updatedProject) => {
    setProjects(
      projects.map((p) =>
        p.id === updatedProject.id ? updatedProject : p
      )
    );
  };

  return { projects, addProject, updateProject };
}

export default useProjectStore;