import { useState } from "react";
import BookListItem from "../components/books/BookListItem";
import { useUserBooks } from "../hooks/useUserBook";

export default function LibraryPage() {
  const [status, setStatus] = useState<string | undefined>();
  const [search, setSearch] = useState("");

  const { data, isLoading } = useUserBooks(status);

  const filteredBooks =
    data?.userBooks?.filter((userBook) => {
      const query = search.toLowerCase();

      return (
        userBook.book.title.toLowerCase().includes(query) ||
        userBook.book.author.toLowerCase().includes(query)
      );
    }) ?? [];

  const tabClass = (value?: string) =>
    `rounded-xl px-4 py-2 transition-all duration-200 cursor-pointer ${
      status === value
        ? "bg-indigo-600 text-white shadow-md"
        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
    }`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Library</h1>

        <p className="mt-2 text-slate-500">
          Manage your books and reading progress.
        </p>
      </div>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search books..."
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
      />

      {/* Tabs */}
      <div className="flex gap-3">
        <button
          onClick={() => setStatus(undefined)}
          className={tabClass(undefined)}
        >
          All
        </button>

        <button
          onClick={() => setStatus("READING")}
          className={tabClass("READING")}
        >
          Reading
        </button>

        <button onClick={() => setStatus("TBR")} className={tabClass("TBR")}>
          TBR
        </button>

        <button
          onClick={() => setStatus("COMPLETED")}
          className={tabClass("COMPLETED")}
        >
          Completed
        </button>

        <button onClick={() => setStatus("DNF")} className={tabClass("DNF")}>
          DNF
        </button>
      </div>

      {/* Book List */}
      <div className="space-y-4">
        {isLoading &&
          [...Array(5)].map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-2xl bg-slate-200"
            />
          ))}

        {!isLoading && filteredBooks.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <h3 className="font-semibold text-slate-900">No books found</h3>

            <p className="mt-2 text-slate-500">Try a different search term.</p>
          </div>
        )}

        {filteredBooks.map((userBook) => (
          <BookListItem key={userBook.id} userBook={userBook} />
        ))}
      </div>
    </div>
  );
}
