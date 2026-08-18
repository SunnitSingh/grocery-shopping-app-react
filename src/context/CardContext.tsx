import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type { GroceryItem } from "../types/grocery";

interface CartContextType {
  cart: GroceryItem[];
  lastCart: GroceryItem[];
  addItem: (item: GroceryItem) => void;
  deleteItem: (index: number) => void;
  undoLastAction: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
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
    setLastCart([...cart]);

    setCart((previousCart) => [
      ...previousCart,
      item,
    ]);
  };

  // Delete item
  const deleteItem = (index: number) => {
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
    <CartContext.Provider
      value={{
        cart,
        lastCart,
        addItem,
        deleteItem,
        undoLastAction,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}