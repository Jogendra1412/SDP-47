import MainLayout from "../layout/MainLayout";
import StatCard from "../components/StatCard";

function AdminDashboard() {
  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl shadow-xl">
        <StatCard title="Total Projects" value="12" color="blue" />
        <StatCard title="Researchers" value="25" color="green" />
        <StatCard title="Milestones" value="48" color="cyan" />
      </div>
<button className="fixed bottom-8 right-8 bg-primary text-white p-4 rounded-full shadow-lg hover:scale-110 transition">
  +
</button>
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="font-semibold mb-4">Recent Activity</h3>

        <ul className="space-y-3 text-slate-600">
          <li>AI Research Project Created</li>
          <li>Milestone “Data Collection” Completed</li>
          <li>New Researcher Assigned</li>
        </ul>
      </div>
    </MainLayout>
  );
}

export default AdminDashboard;