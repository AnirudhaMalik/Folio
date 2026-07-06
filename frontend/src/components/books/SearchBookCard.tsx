import { useState } from "react";
import { useAddBook } from "../../hooks/useAddBook";
import type { SearchBook } from "../../types/book";

interface SearchBookCardProps {
  book: SearchBook;
}

export default function SearchBookCard({ book }: SearchBookCardProps) {
  const addBookMutation = useAddBook();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddBook = () => {
    addBookMutation.mutate(book, {
      onSuccess: () => {
        setIsAdded(true);
      },
    });
  };

  return (
    <div
      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer"
    >
      {book.coverImageUrl ? (
        <div className="overflow-hidden rounded-lg">
          <img
            src={book.coverImageUrl}
            alt={book.title}
            className="h-24 w-16 object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      ) : (
        <div className="h-24 w-16 rounded-lg bg-slate-200" />
      )}

      <div className="flex-1">
        <h3 className="font-semibold text-slate-900">{book.title}</h3>

        <p className="mt-1 text-sm text-slate-500">by {book.author}</p>
      </div>

      <button
        onClick={handleAddBook}
        disabled={addBookMutation.isPending || isAdded}
        className="rounded-xl bg-indigo-600 px-4 py-2 text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
      >
        {isAdded ? "Added ✓" : addBookMutation.isPending ? "Adding..." : "Add"}
      </button>
    </div>
  );
}
