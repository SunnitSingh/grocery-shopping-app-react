import type { GroceryItem as GroceryItemType } from "../types/grocery";
import GroceryItem from "./GroceryItem";

interface GroceryListProps {
  items: GroceryItemType[];
  addItem: (item: GroceryItemType) => void;
}

function GroceryList({ items, addItem }: GroceryListProps) {
  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-slate-100 px-4 py-10 sm:px-6 lg:px-10">

      {/* Product Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <GroceryItem
            key={item.id}
            item={item}
            addItem={addItem}
          />
        ))}
      </div>

    </section>
  );
}

export default GroceryList;