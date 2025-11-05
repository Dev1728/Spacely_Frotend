import React from "react";
// import CouponCode from "../coupon-code";
import { formatCurrency } from "@/src/utils/formatCurrency";

export default function PriceDetails({
  venue,
  type = "booking",
  selectedDays = 1,
  selectedHours = 0,
  numberOfPlates = 0
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
any) {
  // Calculate subtotals
  const dayTotal = venue?.pricePerDay * selectedDays;
  const hourTotal = venue?.pricePerHour * selectedHours;
  const plateTotal = venue?.pricePerPlate * numberOfPlates;

  // Calculate grand total
  const grandTotal = dayTotal + hourTotal + plateTotal;

  // Calculate token amount (if applicable)
  const tokenAmount = type === "booking" ? venue?.tokenAmount : 0;

  return (
    <div className="border border-[#CCCCCC] my-4 rounded-md overflow-hidden">
      <div className="bg-[#E49856] text-white font-inter-semibold text-lg px-5 py-3 flex items-center gap-2">
        Price Details
      </div>

      <div className="p-5 space-y-4">
        {/* Per Day Pricing */}
        {selectedDays > 0 && (
          <div className="flex justify-between items-start">
            <div className="text-gray-600">
              <p>Day Charges</p>
              <p className="text-xs text-gray-500">
                ({formatCurrency(venue?.pricePerDay)} × {selectedDays}{" "}
                {selectedDays === 1 ? "day" : "days"})
              </p>
            </div>
            <span className="text-gray-900 font-medium">
              {formatCurrency(dayTotal)}
            </span>
          </div>
        )}

        {/* Per Hour Pricing */}
        {selectedHours > 0 && (
          <div className="flex justify-between items-start">
            <div className="text-gray-600">
              <p>Hour Charges</p>
              <p className="text-xs text-gray-500">
                ({formatCurrency(venue?.pricePerHour)} × {selectedHours}{" "}
                {selectedHours === 1 ? "hour" : "hours"})
              </p>
            </div>
            <span className="text-gray-900 font-medium">
              {formatCurrency(hourTotal)}
            </span>
          </div>
        )}

        {/* Per Plate Pricing */}
        {numberOfPlates > 0 && (
          <div className="flex justify-between items-start">
            <div className="text-gray-600">
              <p>Food & Beverages</p>
              <p className="text-xs text-gray-500">
                ({formatCurrency(venue?.pricePerPlate)} × {numberOfPlates}{" "}
                {numberOfPlates === 1 ? "plate" : "plates"})
              </p>
            </div>
            <span className="text-gray-900 font-medium">
              {formatCurrency(plateTotal)}
            </span>
          </div>
        )}

        {/* Coupon Code Section */}
        {/* {type === "booking" && <CouponCode />} */}

        {/* Token Amount */}
        {type === "booking" && tokenAmount > 0 && (
          <div className="flex justify-between items-center pt-3 border-t border-dashed border-gray-200">
            <div className="text-gray-600">
              <p>Token Amount</p>
              <p className="text-xs text-gray-500">
                Required to confirm booking
              </p>
            </div>
            <span className="text-[#E49856] font-semibold">
              {formatCurrency(tokenAmount)}
            </span>
          </div>
        )}

        {/* Total Amount */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-200">
          <div>
            <p className="font-semibold text-gray-900">Total Amount</p>
            {type === "booking" && (
              <p className="text-xs text-gray-500">Token amount applicable</p>
            )}
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-[#E49856]">
              {formatCurrency(grandTotal)}
            </p>
            {type === "booking" && tokenAmount > 0 && (
              <p className="text-xs text-gray-500">
                Token: {formatCurrency(tokenAmount)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
