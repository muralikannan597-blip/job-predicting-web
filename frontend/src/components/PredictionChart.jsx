import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function PredictionChart({ history }) {

  const roleCount = {};

  history.forEach(item => {
    const role = item.predictions[0]?.role;

    if(role){
      roleCount[role] = (roleCount[role] || 0) + 1;
    }
  });

  const data = {
    labels: Object.keys(roleCount),
    datasets: [
      {
        data: Object.values(roleCount),
        backgroundColor: [
          "#00bcd4",
          "#4caf50",
          "#ff9800",
          "#e91e63",
          "#9c27b0"
        ]
      }
    ]
  };

  return (
    <div style={{width:"400px", margin:"30px auto"}}>
      <Pie data={data}/>
    </div>
  );
}