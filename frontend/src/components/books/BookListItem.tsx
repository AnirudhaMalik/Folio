import StatusBadge from "./StatusBadge";
import type { UserBook } from "../../types/userBook";
import { Link } from "react-router-dom";

interface BookListItemProps {
  userBook: UserBook;
}

export default function BookListItem({ userBook }: BookListItemProps) {
  const progress =
    userBook.book.pageCount && userBook.book.pageCount > 0
      ? Math.round((userBook.currentPage / userBook.book.pageCount) * 100)
      : 0;

  return (
    <Link to={`/books/${userBook.book.id}`} className="block">
      <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
        {userBook.book.coverImageUrl ? (
          <img
            src={userBook.book.coverImageUrl}
            alt={userBook.book.title}
            className="h-20 w-14 rounded-lg object-cover"
          />
        ) : (
          <div className="h-20 w-14 rounded-lg bg-slate-200" />
        )}

        <div className="flex-1">
          <h3 className="font-semibold text-slate-900">
            {userBook.book.title}
          </h3>

          <p className="text-sm text-slate-500">{userBook.book.author}</p>

          <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
            <div
              className="h-2 rounded-full bg-indigo-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <StatusBadge status={userBook.readStatus} />
      </div>
    </Link>
  );
}
