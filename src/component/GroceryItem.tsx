import type { GroceryItem as GroceryItemType } from "../types/grocery";

interface GroceryItemProps {
  item: GroceryItemType;
  addItem: (item: GroceryItemType) => void;
}

function GroceryItem({ item, addItem }: GroceryItemProps) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-slate-900 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-slate-100">

        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

        {/* Category */}
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-900 shadow-lg">
            {item.category}
          </span>
        </div>

        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 shadow-xl">
            <span className="text-sm font-extrabold text-white">
              ₹{item.price}
            </span>
          </div>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-6">

        {/* Product Name */}
        <h2 className="text-2xl font-extrabold text-white">
          {item.name}
        </h2>

        {/* Description */}
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Fresh and quality {item.name.toLowerCase()} for your everyday needs.
        </p>

        {/* Divider */}
        <div className="my-5 h-px bg-slate-700" />

        {/* Bottom Section */}
        <div className="flex items-center justify-between">

          {/* Product Price */}
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
              Price
            </p>

            <p className="mt-1 text-2xl font-extrabold text-orange-400">
              ₹{item.price}
            </p>
          </div>

          {/* Add Button */}
          <button
            onClick={() => addItem(item)}
            className="rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-orange-400 hover:px-8 hover:shadow-lg hover:shadow-orange-500/30 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default GroceryItem;