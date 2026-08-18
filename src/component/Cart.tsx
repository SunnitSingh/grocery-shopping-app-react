import type { GroceryItem } from "../types/grocery";

interface CartProps {
  cart: GroceryItem[];
  deleteItem: (index: number) => void;
}

function Cart({ cart, deleteItem }: CartProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {cart.map((item, index) => (
        <div
          key={`${item.id}-${index}`}
          className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* Product Image */}
          <div className="relative h-52 overflow-hidden bg-gray-50">
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            {/* Price */}
            <div className="absolute right-3 top-3 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-600 shadow-md">
              ₹{item.price}
            </div>
          </div>

          {/* Product Information */}
          <div className="p-5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-green-600">
              {item.category}
            </p>

            <h2 className="text-xl font-bold text-gray-800">
              {item.name}
            </h2>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-lg font-bold text-gray-800">
                ₹{item.price}
              </span>

              <button
                onClick={() => deleteItem(index)}
                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white active:scale-95"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;