interface CouponProps {
  coupon: string;
  setCoupon: (value: string) => void;
  applyCoupon: () => void;
  couponMessage: string;
}

function Coupon({
  coupon,
  setCoupon,
  applyCoupon,
  couponMessage,
}: CouponProps) {
  return (
    <div className="mt-6 rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-xl font-bold text-gray-800">
        Apply Coupon
      </h2>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder="Enter coupon code"
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <button
          onClick={applyCoupon}
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
        >
          Apply
        </button>
      </div>

      {couponMessage && (
        <p className="mt-3 text-sm font-medium text-green-600">
          {couponMessage}
        </p>
      )}

      <p className="mt-3 text-sm text-gray-500">
        Try coupon: SAVE10
      </p>
    </div>
  );
}

export default Coupon;