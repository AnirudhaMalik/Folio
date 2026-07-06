import { ArcElement, Chart as ChartJS, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import type { UserBook } from "../../types/userBook";

ChartJS.register(ArcElement, Tooltip);

interface Props {
  userBooks: UserBook[];
}

export default function GenreDistributionChart({ userBooks }: Props) {
  const genreCounts: Record<string, number> = {};

  userBooks.forEach((userBook) => {
    userBook.book.categories?.forEach((category) => {
      genreCounts[category] = (genreCounts[category] ?? 0) + 1;
    });
  });

  const sortedGenres = Object.entries(genreCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const labels = sortedGenres.map(([genre]) => genre);

  const values = sortedGenres.map(([, count]) => count);

  const colors = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors,
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Genre Distribution
        </h2>

        <p className="text-sm text-slate-500">Your library by category</p>
      </div>

      {values.length > 0 ? (
        <>
          <div className="mx-auto max-w-60">
            <Doughnut
              data={data}
              options={{
                plugins: {
                  legend: {
                    display: false,
                  },
                },
              }}
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {sortedGenres.map(([genre, count], index) => (
              <div
                key={genre}
                className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1"
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor: colors[index],
                  }}
                />

                <span className="text-sm text-slate-700">{genre}</span>

                <span className="text-sm font-medium text-slate-500">
                  ({count})
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="text-sm text-slate-500">
          No category data available yet.
        </p>
      )}
    </div>
  );
}
