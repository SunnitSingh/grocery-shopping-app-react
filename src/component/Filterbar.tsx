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
    <div className="mb-6 flex flex-col gap-4 sm:flex-row">
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
      >
        <option value="">Sort by Price</option>

        <option value="low">Price: Low to High</option>

        <option value="high">Price: High to Low</option>
      </select>
    </div>
  );
}

export default FilterBar;
