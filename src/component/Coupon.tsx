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
    <div className="mt-6 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-300/30">

      {/* Header */}
      <div className="border-b border-slate-700 px-6 py-5">
        <div className="flex items-center gap-4">

          {/* Coupon Icon */}
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-xl text-white shadow-lg shadow-orange-500/20">
            %
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
              Save More
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-white">
              Have a Coupon?
            </h2>
          </div>

        </div>
      </div>

      {/* Coupon Form */}
      <div className="p-6">

        <div className="flex flex-col gap-3 sm:flex-row">

          {/* Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Enter coupon code"
              className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3.5 text-sm font-semibold uppercase tracking-wide text-white outline-none transition-all duration-300 placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-500 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
            />
          </div>

          {/* Apply Button */}
          <button
            type="button"
            onClick={applyCoupon}
            className="rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:bg-orange-400 hover:shadow-xl hover:shadow-orange-500/30 active:scale-95"
          >
            Apply Coupon
          </button>

        </div>

        {/* Coupon Message */}
        {couponMessage && (
          <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
            <p className="text-sm font-semibold text-emerald-400">
              ✓ {couponMessage}
            </p>
          </div>
        )}

        {/* Available Coupon */}
        <div className="mt-5 flex items-center justify-between rounded-2xl border border-dashed border-slate-700 bg-slate-800/50 px-4 py-3">

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Available Coupon
            </p>

            <p className="mt-1 text-sm font-bold text-white">
              SAVE10
            </p>
          </div>

          <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-bold text-orange-400">
            10% OFF
          </span>

        </div>

      </div>
    </div>
  );
}

export default Coupon;