import { Route, Routes } from "react-router-dom";
import CartPage from "../pages/Cartpage";
import Home from "../pages/Homepage";
import type { GroceryItem } from "../types/grocery";

interface RoutingProps {
  cart: GroceryItem[];
  addItem: (item: GroceryItem) => void;
  deleteItem: (index: number) => void;
  undoLastAction: () => void;
}

function Routing({
  cart,
  addItem,
  deleteItem,
  undoLastAction,
}: RoutingProps) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            addItem={addItem}
          />
        }
      />

      <Route
        path="/cart"
        element={
          <CartPage
            cart={cart}
            deleteItem={deleteItem}
            undoLastAction={undoLastAction}
          />
        }
      />
    </Routes>
  );
}

export default Routing;