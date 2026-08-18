import { useMemo, useState } from "react";
import FilterBar from "../component/Filterbar";
import GroceryList from "../component/GroceryList";
import SearchBar from "../component/Searchbar";
import { groceryData } from "../data/groceryData";
import type { GroceryItem } from "../types/grocery";

interface HomeProps {
  addItem: (item: GroceryItem) => void;
}

function Home({ addItem }: HomeProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const categories = [
    "All",
    ...new Set(
      groceryData.map((item) => item.category)
    ),
  ];

  const filteredItems = useMemo(() => {
    let items = groceryData.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        item.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      items = [...items].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "high") {
      items = [...items].sort(
        (a, b) => b.price - a.price
      );
    }

    return items;
  }, [search, category, sort]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Grocery Items
          </h1>

          <p className="mt-2 text-gray-500">
            Select multiple items and add them to your cart.
          </p>
        </div>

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
    </div>
  );
}

export default Home;