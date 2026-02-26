import MainLayout from "../layout/MainLayout";
import { useState } from "react";

function Researchers() {
  const [researchers, setResearchers] = useState([
    { id: 1, name: "Arjun Mehta", field: "AI", status: "Active" },
    { id: 2, name: "Priya Sharma", field: "Blockchain", status: "Active" },
    { id: 3, name: "Rahul Verma", field: "IoT", status: "Inactive" },
  ]);

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", field: "" });

  const filtered = researchers.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", field: "" });
    setModalOpen(true);
  };

  const openEdit = (researcher) => {
    setEditing(researcher);
    setForm({ name: researcher.name, field: researcher.field });
    setModalOpen(true);
  };

  const saveResearcher = () => {
    if (!form.name || !form.field) return;

    if (editing) {
      setResearchers(
        researchers.map((r) =>
          r.id === editing.id
            ? { ...r, name: form.name, field: form.field }
            : r
        )
      );
    } else {
      setResearchers([
        ...researchers,
        {
          id: Date.now(),
          name: form.name,
          field: form.field,
          status: "Active",
        },
      ]);
    }

    setModalOpen(false);
  };

  const deleteResearcher = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setResearchers(researchers.filter((r) => r.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setResearchers(
      researchers.map((r) =>
        r.id === id
          ? {
              ...r,
              status: r.status === "Active" ? "Inactive" : "Active",
            }
          : r
      )
    );
  };

  return (
    <MainLayout role="Admin">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Researchers</h1>
        <button
          onClick={openAdd}
          className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:scale-105 transition"
        >
          + Add Researcher
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          placeholder="Search researchers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 w-full md:w-1/3 rounded-lg border dark:bg-slate-800 dark:border-slate-700"
        />
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b dark:border-slate-700">
            <tr>
              <th className="py-3">Name</th>
              <th>Field</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((r) => (
              <tr
                key={r.id}
                className="border-b dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
              >
                <td className="py-3">{r.name}</td>
                <td>{r.field}</td>
                <td>
                  <button
                    onClick={() => toggleStatus(r.id)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      r.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {r.status}
                  </button>
                </td>
                <td className="flex gap-4">
                  <button
                    onClick={() => openEdit(r)}
                    className="text-blue-500 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteResearcher(r.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 text-center text-slate-400">
                  No researchers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4">
              {editing ? "Edit Researcher" : "Add Researcher"}
            </h2>

            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full mb-4 px-4 py-2 border rounded-lg dark:bg-slate-700"
            />

            <input
              placeholder="Field"
              value={form.field}
              onChange={(e) =>
                setForm({ ...form, field: e.target.value })
              }
              className="w-full mb-4 px-4 py-2 border rounded-lg dark:bg-slate-700"
            />

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 bg-slate-300 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={saveResearcher}
                className="px-4 py-2 bg-primary text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}

export default Researchers;