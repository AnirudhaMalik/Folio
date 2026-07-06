interface ReadingGoalCardProps {
  current: number;
  goal: number;
}

export default function ReadingGoalCard({
  current,
  goal,
}: ReadingGoalCardProps) {
  const percentage = Math.min(
    Math.round((current / goal) * 100),
    100
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-900">
        Reading Goal
      </h2>

      <p className="mt-4 text-slate-600">
        {current} / {goal} Books
      </p>

      <div className="mt-4 h-3 w-full rounded-full bg-slate-100">
        <div
          className="h-3 rounded-full bg-indigo-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-slate-500">
        {percentage}% completed
      </p>
    </div>
  );
}