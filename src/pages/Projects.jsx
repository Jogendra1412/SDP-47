import MainLayout from "../layout/MainLayout";

function Projects() {
  const projects = [
    { name: "AI Research", status: "Active" },
    { name: "Blockchain Study", status: "Completed" },
    { name: "IoT Smart Systems", status: "Active" }
  ];

  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-8">Projects</h1>

      <div className="grid grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <h3 className="font-semibold mb-2">{project.name}</h3>
            <span
              className={`text-sm px-3 py-1 rounded-full ${
                project.status === "Active"
                  ? "bg-green-100 text-green-600"
                  : "bg-slate-200 text-slate-600"
              }`}
            >
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}

export default Projects;