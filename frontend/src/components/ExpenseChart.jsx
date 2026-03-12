import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ExpenseChart({ expenses }) {

  const monthly = {};

  expenses.forEach(e => {
    const m = new Date(e.date).getMonth() + 1;

    if (!monthly[m]) monthly[m] = 0;

    monthly[m] += Number(e.amount);
  });

  const data = {
    labels: Object.keys(monthly),
    datasets: [
      {
        label: "Monthly Expenses",
        data: Object.values(monthly),
        backgroundColor: "rgba(75,192,192,0.6)"
      }
    ]
  };

  return <Bar data={data} />;
}

export default ExpenseChart;