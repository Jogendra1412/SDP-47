import MainLayout from "../layout/MainLayout";

function Researchers() {
  const researchers = [
    { name: "Arjun Rao", role: "ML Engineer", projects: 3 },
    { name: "Sneha Patel", role: "Data Analyst", projects: 2 },
    { name: "Rahul Mehta", role: "Blockchain Dev", projects: 1 },
  ];

  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-8">Researchers</h1>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <table className="w-full text-left">
          <thead className="border-b">
            <tr>
              <th className="pb-3">Name</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Active Projects</th>
            </tr>
          </thead>
          <tbody>
            {researchers.map((r, index) => (
              <tr key={index} className="border-b hover:bg-slate-50 transition">
                <td className="py-4">{r.name}</td>
                <td>{r.role}</td>
                <td>{r.projects}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

export default Researchers;