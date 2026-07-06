import { useState } from "react";

import SearchBookCard from "../components/books/SearchBookCard";
import { useSearchBooks } from "../hooks/useSearchBooks";
import type { SearchBook } from "../types/book";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const { data: books, isLoading } = useSearchBooks(query);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Discover Books</h1>

        <p className="mt-2 text-slate-500">
          Search and add books to your library.
        </p>
      </div>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title or author..."
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      />

      <div className="space-y-4">
        {query.length > 2 &&
          isLoading &&
          [...Array(6)].map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-2xl bg-slate-200"
            />
          ))}

        {!isLoading &&
          books?.map((book: SearchBook) => (
            <SearchBookCard key={book.googleBooksId} book={book} />
          ))}

        {!isLoading && query.length > 2 && books?.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-lg font-semibold text-slate-900">
              No books found
            </p>

            <p className="mt-2 text-slate-500">Try another title or author.</p>
          </div>
        )}
      </div>
    </div>
  );
}
