import StatsCard from "../components/dashboard/StatsCard";
import CurrentlyReadingCard from "../components/dashboard/CurrentlyReadingCard";
import RecentBookCard from "../components/dashboard/RecentBookCard";
import { useDashboard } from "../hooks/useDashboard";
import { useUserBooks } from "../hooks/useUserBook";
import MonthlyReadingChart from "../components/charts/MonthlyReadingChart";
import ReadingGoalChart from "../components/charts/ReadingGoalChart";
import GenreDistributionChart from "../components/charts/GenreDistributionChart";
import { useMe } from "../hooks/useMe";

export default function DashboardPage() {
  const { data, isLoading: dashboardLoading, isError } = useDashboard();
  const { data: meData } = useMe();

  const { data: libraryData, isLoading: libraryLoading } = useUserBooks();

  if (dashboardLoading || libraryLoading) {
    return (
      <div className="space-y-8">
        <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-2xl bg-slate-200"
            />
          ))}
        </div>

        <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
      </div>
    );
  }

  if (isError) {
    return <div>Failed to load dashboard.</div>;
  }

  const userBooks = libraryData?.userBooks ?? [];
  const currentlyReading = userBooks.find(
    (book) => book.readStatus === "READING",
  );

  const recentlyAdded = userBooks.slice(0, 3);
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Welcome back</p>

            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              {meData?.user?.username}
            </h1>

            <p className="mt-3 text-slate-600">
              {data?.completed ?? 0} books completed this year.
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-slate-500">Reading Goal</p>

            <p className="text-3xl font-bold text-indigo-600">
              {data?.completed ?? 0}
              <span className="text-lg text-slate-400">
                /{meData?.user?.yearlyGoal ?? 50}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Books Read"
          value={data?.completed ?? 0}
          subtitle="Completed books"
        />

        <StatsCard
          title="Currently Reading"
          value={data?.reading ?? 0}
          subtitle="Active books"
        />

        <StatsCard
          title="TBR"
          value={data?.tbr ?? 0}
          subtitle="Waiting to read"
        />

        <StatsCard
          title="Reviews"
          value={data?.reviews ?? 0}
          subtitle="Written reviews"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <MonthlyReadingChart userBooks={userBooks} />

        <ReadingGoalChart
          completed={data?.completed ?? 0}
          goal={meData?.user?.yearlyGoal ?? 50}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {currentlyReading ? (
          <CurrentlyReadingCard
            title={currentlyReading.book.title}
            author={currentlyReading.book.author}
            coverImageUrl={currentlyReading.book.coverImageUrl ?? undefined}
            currentPage={currentlyReading.currentPage}
            pageCount={currentlyReading.book.pageCount ?? 0}
            progress={
              currentlyReading.book.pageCount
                ? Math.round(
                    (currentlyReading.currentPage /
                      currentlyReading.book.pageCount) *
                      100,
                  )
                : 0
            }
          />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              Currently Reading
            </h2>

            <p className="text-slate-500">
              You are not reading any book right now.
            </p>
          </div>
        )}

        <GenreDistributionChart userBooks={userBooks} />
      </div>

      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          Recently Added
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentlyAdded.map((userBook) => (
            <RecentBookCard
              key={userBook.id}
              title={userBook.book.title}
              author={userBook.book.author}
              coverImageUrl={userBook.book.coverImageUrl ?? undefined}
              readStatus={userBook.readStatus}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
