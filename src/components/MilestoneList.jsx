import { useState } from "react";

function MilestoneList() {
  const [milestones, setMilestones] = useState([
    { id: 1, title: "Literature Review", status: "Pending" },
    { id: 2, title: "Data Collection", status: "Completed" },
  ]);

  const toggleStatus = (id) => {
    setMilestones(
      milestones.map((m) =>
        m.id === id
          ? {
              ...m,
              status: m.status === "Pending" ? "Completed" : "Pending",
            }
          : m
      )
    );
  };

  return (
    <div className="card">
      <h4 style={{ marginBottom: "15px" }}>Milestones</h4>

      {milestones.map((m) => (
        <div
          key={m.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <div>
            <strong>{m.title}</strong>
            <p style={{ margin: 0, color: "#64748b" }}>
              Status: {m.status}
            </p>
          </div>

          <button className="btn" onClick={() => toggleStatus(m.id)}>
            Toggle
          </button>
        </div>
      ))}
    </div>
  );
}

export default MilestoneList;