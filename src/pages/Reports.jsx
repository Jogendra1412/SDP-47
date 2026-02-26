import MainLayout from "../layout/MainLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Reports() {
  const data = [
    { name: "Jan", projects: 4 },
    { name: "Feb", projects: 7 },
    { name: "Mar", projects: 5 },
  ];

  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-8">Reports</h1>

      <div className="bg-white p-6 rounded-2xl shadow-md h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="projects" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </MainLayout>
  );
}

export default Reports;