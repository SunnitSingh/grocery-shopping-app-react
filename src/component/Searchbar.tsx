interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

function SearchBar({ search, setSearch }: SearchBarProps) {
  return (
    <div className="mx-auto mb-8 max-w-2xl px-4 sm:px-0">
      <div className="group relative">

        {/* Search Icon */}
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5">
          <svg
            className="h-5 w-5 text-slate-400 transition-colors duration-300 group-focus-within:text-orange-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>

        {/* Search Input */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for fresh groceries..."
          className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-5 text-sm font-medium text-slate-800 shadow-md shadow-slate-200/50 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 focus:shadow-lg"
        />

        {/* Search Status */}
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500 transition-colors duration-200 hover:bg-orange-100 hover:text-orange-600"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;