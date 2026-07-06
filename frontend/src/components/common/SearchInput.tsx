interface SearchInputProps {
  placeholder?: string;
}

export default function SearchInput({
  placeholder = "Search...",
}: SearchInputProps) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500"
    />
  );
}