import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChart({ data }) {

  const unitCount = {};

  data.forEach(item => {
    unitCount[item.unit] = (unitCount[item.unit] || 0) + 1;
  });

  const chartData = {
    labels: Object.keys(unitCount),
    datasets: [
      {
        data: Object.values(unitCount),
        backgroundColor: [
          "#0d6efd",
          "#198754",
          "#ffc107"
        ]
      }
    ]
  };

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="fw-bold mb-3">🥧 Unit Distribution</h5>
      <Pie data={chartData} />
    </div>
  );
}