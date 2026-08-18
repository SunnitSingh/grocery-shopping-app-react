import { useState } from "react";
import FilterBar from "../component/Filterbar";
import GroceryList from "../component/GroceryList";
import SearchBar from "../component/Searchbar";
import { useCart } from "../context/CardContext";
import { groceryData } from "../data/groceryData";

function Home() {
  const { addItem } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const categories = [
    "All",
    ...new Set(groceryData.map((item) => item.category)),
  ];

  let filteredItems = groceryData.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      item.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredItems = [...filteredItems].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "high") {
    filteredItems = [...filteredItems].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-slate-100 px-4 py-10 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          categories={categories}
        />

        <GroceryList
          items={filteredItems}
          addItem={addItem}
        />

      </div>
    </main>
  );
}

export default Home;