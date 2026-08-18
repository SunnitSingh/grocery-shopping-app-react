import { useState } from "react";
import Cart from "../component/Cart";
import Coupon from "../component/Coupon";
import Summary from "../component/Summary";
import type { GroceryItem } from "../types/grocery";
import { calculateDiscount } from "../utils/discount";

interface CartPageProps {
  cart: GroceryItem[];
  deleteItem: (index: number) => void;
  undoLastAction: () => void;
}

function CartPage({
  cart,
  deleteItem,
  undoLastAction,
}: CartPageProps) {
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const discount = calculateDiscount(total);

  const priceAfterDiscount = total - discount;

  const finalAmount =
    priceAfterDiscount - couponDiscount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "SAVE10") {
      const discountAmount =
        priceAfterDiscount * 0.1;

      setCouponDiscount(discountAmount);

      setCouponMessage(
        "Coupon applied! You got 10% extra discount."
      );
    } else {
      setCouponDiscount(0);

      setCouponMessage(
        "Invalid coupon code."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <p className="text-lg text-gray-500">
              Your cart is empty.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">

            <div className="md:col-span-2">
              <Cart
                cart={cart}
                deleteItem={deleteItem}
              />

              <button
                onClick={undoLastAction}
                className="mt-4 rounded-lg bg-gray-700 px-5 py-2 font-medium text-white hover:bg-gray-800"
              >
                Undo Last Action
              </button>

              <Coupon
                coupon={coupon}
                setCoupon={setCoupon}
                applyCoupon={applyCoupon}
                couponMessage={couponMessage}
              />
            </div>

            <Summary
              total={total}
              discount={discount}
              couponDiscount={couponDiscount}
              finalAmount={finalAmount}
            />

          </div>
        )}

      </div>
    </div>
  );
}

export default CartPage;