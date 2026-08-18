import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./component/Navbar";
import Routing from "./Routing/Routing";
import type { GroceryItem } from "./types/grocery";

function App() {
  const [cart, setCart] = useState<GroceryItem[]>([]);
  const [lastCart, setLastCart] = useState<GroceryItem[]>([]);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("grocery-cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem(
      "grocery-cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  // Add item
  const addItem = (item: GroceryItem) => {
    // Save current cart before changing it
    setLastCart([...cart]);

    setCart((previousCart) => [
      ...previousCart,
      item,
    ]);
  };

  // Delete only one item
  const deleteItem = (index: number) => {
    // Save current cart before deleting
    setLastCart([...cart]);

    setCart((previousCart) =>
      previousCart.filter(
        (_, itemIndex) => itemIndex !== index
      )
    );
  };

  // Undo last action
  const undoLastAction = () => {
    setCart(lastCart);
  };

  return (
    <BrowserRouter>
      <Navbar cartCount={cart.length} />

      <Routing
        cart={cart}
        addItem={addItem}
        deleteItem={deleteItem}
        undoLastAction={undoLastAction}
      />
    </BrowserRouter>
  );
}

export default App;