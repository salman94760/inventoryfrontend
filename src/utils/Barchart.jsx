import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function BarChart({ color,text,data }) {
  const chartData = {
    labels: data.map(item => item.name),
    datasets: [
      {
        label: "Quantity",
        data: data.map(item => item.qty),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  };

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="fw-bold mb-3">📊 {text}</h5>
      <Bar data={chartData} />
    </div>
  );
}