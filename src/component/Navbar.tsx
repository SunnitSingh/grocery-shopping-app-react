import { Link } from "react-router-dom";
import { useCart } from "../context/CardContext";

function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-lg font-black text-white shadow-md shadow-orange-500/20 transition-transform duration-300 group-hover:rotate-6">
            G
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              Grocery
              <span className="text-orange-400">
                App
              </span>
            </h1>

            <p className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500 sm:block">
              Fresh • Simple • Fast
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-2">

          <Link
            to="/"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-slate-800 hover:text-white"
          >
            Home
          </Link>

          <Link
            to="/cart"
            className="group flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:bg-orange-400 hover:shadow-lg active:scale-95"
          >
            <span>Cart</span>

            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-orange-600 transition-transform duration-300 group-hover:scale-110">
              {cart.length}
            </span>
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;