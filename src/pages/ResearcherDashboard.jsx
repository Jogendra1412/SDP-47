import MainLayout from "../layout/MainLayout";
import StatCard from "../components/StatCard";

function ResearcherDashboard() {
  return (
    <MainLayout role="Researcher">
      <h1 className="text-3xl font-bold mb-8">Researcher Dashboard</h1>

      <div className="grid grid-cols-2 gap-6 mb-10">
        <StatCard title="Assigned Projects" value="4" color="blue" />
        <StatCard title="Completed Milestones" value="9" color="green" />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="font-semibold mb-4">My Tasks</h3>

        <ul className="space-y-3 text-slate-600">
          <li>Complete Literature Review</li>
          <li>Upload Dataset</li>
          <li>Prepare Presentation</li>
        </ul>
      </div>
    </MainLayout>
  );
}

export default ResearcherDashboard;