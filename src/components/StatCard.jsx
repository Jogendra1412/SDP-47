import { useEffect, useState } from "react";

function StatCard({ title, value, color }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    if (start === end) return;

    let duration = 1000;
    let increment = end / (duration / 10);

    let timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, 10);

    return () => clearInterval(timer);
  }, [value]);

  const colors = {
    blue: "from-indigo-500 to-indigo-600",
    green: "from-emerald-500 to-emerald-600",
    cyan: "from-cyan-500 to-cyan-600",
  };

  return (
    <div
      className={`p-6 rounded-2xl text-white bg-gradient-to-r ${colors[color]} shadow-lg`}
    >
      <h4>{title}</h4>
      <div className="text-3xl font-bold mt-2">{count}</div>
    </div>
  );
}

export default StatCard;