interface RecentBookCardProps {
  title: string;
  author: string;
  coverImageUrl?: string;
  readStatus: string;
}

export default function RecentBookCard({
  title,
  author,
  coverImageUrl,
  readStatus,
}: RecentBookCardProps) {
  const statusStyles = {
    TBR: "bg-amber-100 text-amber-700",
    READING: "bg-indigo-100 text-indigo-700",
    COMPLETED: "bg-green-100 text-green-700",
    DNF: "bg-red-100 text-red-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex gap-4">
        {coverImageUrl ? (
          <img
            src={coverImageUrl}
            alt={title}
            className="h-24 w-16 rounded-lg object-cover"
          />
        ) : (
          <div className="h-24 w-16 rounded-lg bg-slate-200" />
        )}

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h3 className="line-clamp-2 font-semibold text-slate-900">
              {title}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {author}
            </p>
          </div>

          <span
            className={`mt-3 w-fit rounded-full px-3 py-1 text-xs font-medium ${
              statusStyles[
                readStatus as keyof typeof statusStyles
              ]
              ?? "bg-slate-100 text-slate-600"
            }`}
          >
            {readStatus}
          </span>
        </div>
      </div>
    </div>
  );
}