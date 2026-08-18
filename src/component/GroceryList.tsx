import type { GroceryItem as GroceryItemType } from "../types/grocery";
import GroceryItem from "./GroceryItem";

interface GroceryListProps {
  items: GroceryItemType[];
  addItem: (item: GroceryItemType) => void;
}

function GroceryList({
  items,
  addItem,
}: GroceryListProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <GroceryItem
          key={item.id}
          item={item}
          addItem={addItem}
        />
      ))}
    </div>
  );
}

export default GroceryList;