import { Link } from "react-router-dom";

interface NavbarProps {
  cartCount: number;
}

function Navbar({ cartCount }: NavbarProps) {
  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          GroceryApp
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-medium text-gray-700 hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            to="/cart"
            className="font-medium text-gray-700 hover:text-blue-600"
          >
            Cart
            <span className="ml-2 rounded-full bg-blue-600 px-2 py-1 text-xs text-white">
              {cartCount}
            </span>
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;