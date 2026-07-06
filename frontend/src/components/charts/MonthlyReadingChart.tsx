import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import type { UserBook } from "../../types/userBook";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface Props {
  userBooks: UserBook[];
}

export default function MonthlyReadingChart({ userBooks }: Props) {
  const monthlyCounts = Array(12).fill(0);

  userBooks.forEach((book) => {
    if (book.readStatus === "COMPLETED" && book.completedAt) {
      const month = new Date(book.completedAt).getMonth();

      monthlyCounts[month]++;
    }
  });

  const data = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],

    datasets: [
      {
        label: "Books Read",
        data: monthlyCounts,
        backgroundColor: "#6366f1",
        borderRadius: 8,
        borderSkipped: false,
        maxBarThickness: 40,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },

        ticks: {
          color: "#64748b",
        },
      },

      y: {
        beginAtZero: true,

        ticks: {
          stepSize: 1,
          color: "#64748b",
        },

        grid: {
          color: "#e2e8f0",
        },
      },
    },
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Monthly Reading Activity
        </h2>

        <p className="text-sm text-slate-500">Books finished per month</p>
      </div>

      <div className="h-72">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
