interface BookHeroProps {
  title: string;
  author: string;
  coverImageUrl?: string;
  readStatus: string;
  currentPage: number;
  pageCount: number;
}

export default function BookHero({
  title,
  author,
  coverImageUrl,
  readStatus,
  currentPage,
  pageCount,
}: BookHeroProps) {
  const progress =
    pageCount > 0 ? Math.round((currentPage / pageCount) * 100) : 0;

  const statusStyles = {
    TBR: "bg-amber-100 text-amber-700 border-amber-200",
    READING: "bg-blue-100 text-blue-700 border-blue-200",
    COMPLETED: "bg-green-100 text-green-700 border-green-200",
    DNF: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex gap-6">
        {coverImageUrl ? (
          <img
            src={coverImageUrl}
            alt={title}
            className="h-64 w-44 rounded-xl object-cover shadow-md"
          />
        ) : (
          <div className="h-64 w-44 rounded-xl bg-slate-200" />
        )}

        <div className="flex flex-1 flex-col justify-center">
          <p className="text-sm italic text-slate-400">Book in your library</p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>

          <p className="mt-2 text-base text-slate-500">{author}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span
              className={`rounded-full border px-3 py-1 text-sm font-medium ${
                statusStyles[readStatus as keyof typeof statusStyles]
              }`}
            >
              {readStatus}
            </span>

            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">
              {pageCount} pages
            </span>
          </div>

          {readStatus === "READING" && (
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-slate-500">Reading Progress</span>

                <span className="text-sm font-medium text-slate-700">
                  {currentPage} / {pageCount} pages • {progress}%
                </span>
              </div>

              <div className="h-2 rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
