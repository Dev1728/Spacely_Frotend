import React from "react";

export default function ImportantInfo() {
  return (
    <div className="border border-gray-300 my-4 rounded-md ">
      <div className="bg-[#F2C94C] rounded-t-md font-inter-medium text-[#333333] text-[18px] px-[20px] py-[13px]">
        Important information about your booking
      </div>
      <div className="list-decimal list-inside space-y-1 text-sm px-[20px] py-[22px]">
        <ol className="list-decimal list-inside space-y-1 text-[15px]">
          <li>
            This rate is non-refundable. If you change or cancel your booking
            you will not get a refund or credit to use for a future stay.
          </li>
          <li>No changes or refunds will apply to your reservation.</li>
          <li>Room price is per night basis on arrival.</li>
          <li>No photos will be needed for late check-in / early check-out.</li>
        </ol>
        <div className="mt-[20px] flex items-start text-[14px] text-[#4F4F4F] gap-2">
          {/* <input type="checkbox" className="mt-1" /> */}
          <p className="text-sm">
            By clicking the button below, I acknowledge that I have reviewed the{" "}
            <span className="text-[#4263C9] cursor-pointer">
              Privacy Statement
            </span>{" "}
            and have received and accept the{" "}
            <span className="text-[#4263C9] cursor-pointer">
              Rules and Restrictions
            </span>{" "}
            and{" "}
            <span className="text-[#4263C9] cursor-pointer">Terms of Use</span>.
          </p>
        </div>
        <div className="mt-[10px] flex items-start gap-2">
          <img src="/lock.svg" />
          <p className="text-[#4F4F4F] text-[14px]">
            We use secure transmission and encrypted storage to protect your
            personal information.
          </p>
        </div>
      </div>
    </div>
  );
}
