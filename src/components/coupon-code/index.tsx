import React from "react";
import { Button } from "../common/Button";

export default function CouponCode() {
  const [showCouponCode, setShowCouponCode] = React.useState(false);
  return (
    <>
      <div
        className="text-[#E49856] text-[14px] mt-2 cursor-pointer"
        onClick={() => setShowCouponCode(!showCouponCode)}
      >
        Use a coupon or Reward Coins
      </div>
      {showCouponCode && (
        <div>
          <label className="block text-[#181818] font-inter-semibold mt-[24px] mb-[10px] text-[14px]">
            Coupon Code
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-[10px]">
            <input
              className="p-[12px] bg-[#F9F1F5] border-none !rounded-[8px] w-full focus:outline-none"
              type="text"
              placeholder="Enter Coupon Code"
              //   value={phoneNumber}
              //   onChange={(e) => setPhoneNumber(e.target.value)}
            />
            <Button
              variant="primary"
              className="!bg-[#20A397] !rounded-[8px] p-[11px] w-fit"
            >
              Apply Coupon
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
