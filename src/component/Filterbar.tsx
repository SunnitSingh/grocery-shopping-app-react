interface FilterBarProps {
  category: string;
  setCategory: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  categories: string[];
}

function FilterBar({
  category,
  setCategory,
  sort,
  setSort,
  categories,
}: FilterBarProps) {
  return (
    <div className="mb-8 rounded-3xl bg-slate-900 p-5 shadow-xl shadow-slate-300/30">

      {/* Filter Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
            Browse
          </p>

          <h2 className="mt-1 text-xl font-extrabold text-white">
            Filter Products
          </h2>
        </div>

        <div className="hidden rounded-full bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-400 sm:block">
          Find what you need
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* Category Filter */}
        <div className="group">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Category
          </label>

          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3.5 pr-12 text-sm font-semibold text-white outline-none transition-all duration-300 hover:border-slate-600 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
            >
              {categories.map((item) => (
                <option
                  key={item}
                  value={item}
                  className="bg-slate-900 text-white"
                >
                  {item}
                </option>
              ))}
            </select>

            {/* Arrow */}
            <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-orange-400">
              ▼
            </div>
          </div>
        </div>

        {/* Sort Filter */}
        <div className="group">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Sort Products
          </label>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full appearance-none rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3.5 pr-12 text-sm font-semibold text-white outline-none transition-all duration-300 hover:border-slate-600 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
            >
              <option value="" className="bg-slate-900 text-white">
                Sort by Price
              </option>

              <option value="low" className="bg-slate-900 text-white">
                Price: Low to High
              </option>

              <option value="high" className="bg-slate-900 text-white">
                Price: High to Low
              </option>
            </select>

            {/* Arrow */}
            <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-orange-400">
              ▼
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default FilterBar;