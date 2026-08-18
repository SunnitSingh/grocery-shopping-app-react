interface SummaryProps {
  total: number;
  discount: number;
  couponDiscount: number;
  finalAmount: number;
}

function Summary({
  total,
  discount,
  couponDiscount,
  finalAmount,
}: SummaryProps) {
  return (
    <div className="sticky top-24 h-fit overflow-hidden rounded-3xl bg-slate-900 shadow-2xl shadow-slate-300/40">

      {/* Header */}
      <div className="border-b border-slate-700 px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
              Checkout
            </p>

            <h2 className="mt-1 text-2xl font-extrabold text-white">
              Order Summary
            </h2>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-lg shadow-lg shadow-orange-500/20">
            ₹
          </div>
        </div>
      </div>

      {/* Price Details */}
      <div className="space-y-4 px-6 py-6">

        {/* Total */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">
            Subtotal
          </span>

          <span className="font-semibold text-white">
            ₹{total.toFixed(2)}
          </span>
        </div>

        {/* Discount */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">
            Discount
          </span>

          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-bold text-emerald-400">
            - ₹{discount.toFixed(2)}
          </span>
        </div>

        {/* Coupon Discount */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">
            Coupon Discount
          </span>

          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-bold text-emerald-400">
            - ₹{couponDiscount.toFixed(2)}
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-slate-700 pt-5" />

        {/* Payable Amount */}
        <div className="rounded-2xl bg-slate-800 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Amount to Pay
              </p>

              <p className="mt-1 text-3xl font-extrabold text-orange-400">
                ₹{finalAmount.toFixed(2)}
              </p>
            </div>

            <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
              Final
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          type="button"
          className="w-full rounded-2xl bg-orange-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:bg-orange-400 hover:shadow-xl hover:shadow-orange-500/30 active:scale-[0.98]"
        >
          Proceed to Checkout
        </button>

        <p className="text-center text-xs text-slate-500">
          Secure checkout • No hidden charges
        </p>
      </div>
    </div>
  );
}

export default Summary;