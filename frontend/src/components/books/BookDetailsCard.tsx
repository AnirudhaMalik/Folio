interface Props {
  pageCount: number;
  publishedYear?: number;
  categories?: string[];
}

export default function BookDetailsCard({
  pageCount,
  publishedYear,
  categories,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-slate-900">
        Book Details
      </h2>

      <div className="space-y-5">
        <div>
          <p className="text-sm text-slate-500">Published</p>

          <p className="mt-1 font-medium text-slate-900">
            {publishedYear ?? "Unknown"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Pages</p>

          <p className="mt-1 font-medium text-slate-900">{pageCount}</p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Categories</p>

          <div className="mt-3 flex flex-wrap gap-2">
            {categories && categories.length > 0 ? (
              categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
                >
                  {category}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                No categories available
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
