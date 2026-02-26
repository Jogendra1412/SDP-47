import MainLayout from "../layout/MainLayout";

function Milestones() {
  const milestones = [
    { title: "Data Collection", status: "Completed" },
    { title: "Model Training", status: "In Progress" },
    { title: "Final Evaluation", status: "Pending" },
  ];

  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-8">Milestones</h1>

      <div className="space-y-4">
        {milestones.map((m, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-center"
          >
            <span>{m.title}</span>
            <span
              className={`px-3 py-1 rounded-full text-sm ${
                m.status === "Completed"
                  ? "bg-green-100 text-green-600"
                  : m.status === "In Progress"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-slate-200 text-slate-600"
              }`}
            >
              {m.status}
            </span>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}

export default Milestones;