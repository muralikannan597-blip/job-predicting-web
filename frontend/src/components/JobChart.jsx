import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function JobChart({ predictions }) {

  if (!predictions || predictions.length === 0) return null;

  const labels = predictions.map(p => p.role);
  const values = predictions.map(p => parseFloat(p.confidence));

  const data = {
    labels,
    datasets: [
      {
        label: "Prediction Confidence %",
        data: values,
        backgroundColor: "#38bdf8"
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false }
    }
  };

  return (
    <div style={{marginTop:"40px"}}>
      <h3>Job Prediction Distribution</h3>
      <Bar data={data} options={options}/>
    </div>
  );
}