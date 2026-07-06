interface CurrentlyReadingCardProps {
  title: string;
  author: string;
  progress: number;
  coverImageUrl?: string;
  currentPage: number;
  pageCount: number;
}

export default function CurrentlyReadingCard({
  title,
  author,
  progress,
  coverImageUrl,
  currentPage,
  pageCount,
}: CurrentlyReadingCardProps) {
  const pagesLeft = Math.max(pageCount - currentPage, 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Currently Reading
          </h2>

          <p className="text-sm text-slate-500">Your active book</p>
        </div>

        <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-600">
          {progress}%
        </span>
      </div>

      <div className="flex gap-5">
        {coverImageUrl ? (
          <img
            src={coverImageUrl}
            alt={title}
            className="h-32 w-24 rounded-lg object-cover shadow-sm"
          />
        ) : (
          <div className="h-32 w-24 rounded-lg bg-slate-200" />
        )}

        <div className="flex flex-1 flex-col justify-center">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>

          <p className="mt-1 text-sm text-slate-500">{author}</p>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-500">Reading Progress</span>

              <span className="font-medium text-slate-700">{progress}%</span>
            </div>

            <div className="h-3 w-full rounded-full bg-slate-100">
              <div
                className="h-3 rounded-full bg-indigo-500 transition-all duration-300"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              {currentPage} / {pageCount} pages
            </p>

            <p className="text-sm font-medium text-indigo-600">
              {pagesLeft} pages left
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
