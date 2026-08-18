import { useState } from "react";
import Cart from "../component/Cart";
import Coupon from "../component/Coupon";
import Summary from "../component/Summary";
import { useCart } from "../context/CardContext";
import { calculateDiscount } from "../utils/discount";

function CartPage() {
  const {
    cart,
    deleteItem,
    undoLastAction,
  } = useCart();

  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  // Calculate discount based on total
  const discount = calculateDiscount(total);

  // Calculate coupon discount
  const couponDiscount =
    coupon.toUpperCase() === "SAVE10"
      ? total * 0.1
      : 0;

  // Calculate final amount
  const finalAmount =
    total - discount - couponDiscount;

  // Apply coupon
  const applyCoupon = () => {
    if (coupon.toUpperCase() === "SAVE10") {
      setCouponMessage(
        "Coupon applied successfully!"
      );
    } else {
      setCouponMessage(
        "Invalid coupon code."
      );
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-slate-100 px-4 py-10 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Cart */}
          <div className="lg:col-span-2">

            <Cart
              cart={cart}
              deleteItem={deleteItem}
            />

            <button
              onClick={undoLastAction}
              className="mt-5 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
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

          {/* Summary */}
          <Summary
            total={total}
            discount={discount}
            couponDiscount={couponDiscount}
            finalAmount={finalAmount}
          />

        </div>

      </div>
    </main>
  );
}

export default CartPage;