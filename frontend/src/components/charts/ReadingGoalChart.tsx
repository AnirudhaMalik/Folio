import { ArcElement, Chart as ChartJS, Tooltip, Legend } from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  completed: number;
  goal: number;
}

export default function ReadingGoalChart({ completed, goal }: Props) {
  const data = {
    datasets: [
      {
        data: [completed, Math.max(goal - completed, 0)],

        backgroundColor: ["#6366f1", "#e2e8f0"],

        borderWidth: 0,
      },
    ],
  };
  const options = {
    responsive: true,
    cutout: "72%",

    plugins: {
      legend: {
        display: false,
      },
    },
  };
  const percentage = goal > 0 ? Math.round((completed / goal) * 100) : 0;
  
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">Reading Goal</h2>

        <p className="text-sm text-slate-500">
          {completed} of {goal} books completed
        </p>
      </div>

      <div className="relative mx-auto h-72 w-72">
        <Doughnut data={data} options={options} />

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900">
            {percentage}%
          </span>

          <span className="text-sm text-slate-500">of goal</span>
        </div>
      </div>

      <p className="mt-4 text-center text-slate-500">
        {completed} / {goal} books
      </p>
    </div>
  );
}
