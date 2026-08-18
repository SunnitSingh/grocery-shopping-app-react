import type { GroceryItem as GroceryItemType } from "../types/grocery";

interface GroceryItemProps {
  item: GroceryItemType;
  addItem: (item: GroceryItemType) => void;
}

function GroceryItem({
  item,
  addItem,
}: GroceryItemProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="h-48 w-full bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Product Information */}
      <div className="p-5">

        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {item.name}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {item.category}
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            ₹{item.price}
          </span>
        </div>

        <button
          onClick={() => addItem(item)}
          className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default GroceryItem;