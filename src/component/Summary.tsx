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
    <div className="h-fit rounded-xl bg-white p-6 shadow">
      <h2 className="mb-5 text-xl font-bold text-gray-800">
        Order Summary
      </h2>

      <div className="flex justify-between">
        <span className="text-gray-600">
          Total
        </span>

        <span className="font-semibold">
          ₹{total.toFixed(2)}
        </span>
      </div>

      <div className="mt-3 flex justify-between">
        <span className="text-gray-600">
          Discount
        </span>

        <span className="font-semibold text-green-600">
          - ₹{discount.toFixed(2)}
        </span>
      </div>

      <div className="mt-3 flex justify-between">
        <span className="text-gray-600">
          Coupon Discount
        </span>

        <span className="font-semibold text-green-600">
          - ₹{couponDiscount.toFixed(2)}
        </span>
      </div>

      <div className="my-5 border-t" />

      <div className="flex justify-between text-lg font-bold">
        <span>
          Payable
        </span>

        <span className="text-blue-600">
          ₹{finalAmount.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

export default Summary;