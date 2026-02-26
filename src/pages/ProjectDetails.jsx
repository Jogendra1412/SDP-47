import { useParams } from "react-router-dom";
import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import useProjectStore from "../Store/useProjectStore";

function ProjectDetail() {
  const { id } = useParams();
  const { projects } = useProjectStore();
  const [tab, setTab] = useState("overview");

  const project = projects.find((p) => p.id === Number(id));

  if (!project) return null;

  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-6">{project.name}</h1>

      {/* Tabs */}
      <div className="flex gap-6 border-b mb-6">
        {["overview", "milestones"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-2 ${
              tab === t
                ? "border-b-2 border-primary text-primary"
                : "text-slate-500"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="bg-white p-6 rounded-2xl shadow">
          <p>Status: {project.status}</p>
          <p>Total Milestones: {project.milestones.length}</p>
        </div>
      )}

      {tab === "milestones" && (
        <div className="grid grid-cols-3 gap-6">
          {["Todo", "In Progress", "Done"].map((column) => (
            <div
              key={column}
              className="bg-white p-4 rounded-2xl shadow"
            >
              <h3 className="font-semibold mb-4">{column}</h3>
              {project.milestones
                .filter((m) => m.status === column)
                .map((m) => (
                  <div
                    key={m.id}
                    className="bg-slate-100 p-3 rounded-lg mb-2"
                  >
                    {m.title}
                  </div>
                ))}
            </div>
          ))}
        </div>
      )}
    </MainLayout>
  );
}

export default ProjectDetail;