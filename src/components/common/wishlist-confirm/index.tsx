import React from "react";
import { Button } from "../Button";
import DialogueBox from "../DialougeBox";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function WishlistConfirm({ setIsModelOpen }: any) {
  return (
    <DialogueBox
      label=""
      setIsModelOpen={setIsModelOpen}
      className="w-[90vw] sm:w-[600px] !p-0"
    >
      <div className="p-4 sm:p-5 lg:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-5">
          <div className="flex justify-center w-full sm:w-auto">
            <img
              src="/trash.svg"
              alt="Remove item"
              className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-inter-semibold leading-tight">
              Want to remove this item from your Wishlist?
            </h3>
            <p className="text-[#8A95A8] text-sm sm:text-base mt-2 sm:mt-3">
              Removing this item will permanently delete it from your Wishlist
            </p>
          </div>
        </div>

        <div className="flex justify-center sm:justify-end items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
          <Button
            variant="outline"
            className="text-[#667085] !border-none rounded-lg hover:bg-gray-50 transition-colors"
            size="md"
            onClick={() => setIsModelOpen(false)}
          >
            No, Cancel pls
          </Button>
          <Button
            variant="primary"
            className="!bg-[#D92D20] !border-[#D92D20] hover:!bg-[#C01D11] hover:!border-[#C01D11] rounded-lg transition-colors"
            size="md"
            onClick={() => setIsModelOpen(false)}
          >
            Remove it
          </Button>
        </div>
      </div>
    </DialogueBox>
  );
}
