"use client";
import React, { useState } from "react";
import ConfirmVisit from "@/src/components/confirm-visit";
import ImportantInfo from "@/src/components/important-info";
import CheckoutDetailsCard from "@/src/components/checkout-details-card";
import PriceDetails from "@/src/components/price-details";
import { useVenueDetails } from "@/src/hooks/useVenueDetails";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { useConfirmVisit } from "@/src/hooks/useConfirmVisit";

const BookingScreen = () => {
  const [gender, setGender] = useState<string>("");
  const [showDialogue, setShowDialogue] = useState(false);

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" }
  ];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { id }: any = useParams();
  const { data: venue } = useVenueDetails(id as string);
  const { mutate: confirmVisit, isPending } = useConfirmVisit({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onSuccess: (data: any) => {
      localStorage.setItem("user", JSON.stringify(data?.data));
      toast.success("Booking Confirm");
      setShowDialogue(true);
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error.response.data.message || "something went wrong");
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    confirmVisit({
      spaceId: id,
      data: values
    });
  };
  return (
    <div className="bg-[#F2F5FC] py-6 sm:py-8 lg:py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-inter-bold mb-4 sm:mb-6">
          Visit Now
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2 order-1 lg:order-none">
            <ConfirmVisit
              showDialogue={showDialogue}
              setShowDialogue={setShowDialogue}
              title="Confirm Visit"
              gender={gender}
              onSubmit={handleSubmit}
              setGender={setGender}
              genderOptions={genderOptions}
              isPending={isPending}
              venueName={venue?.venueName}
            />
            <ImportantInfo />
          </div>

          <div className="lg:col-span-1 order-2 lg:order-none">
            <CheckoutDetailsCard venue={venue} />
            <PriceDetails type="visit-now" venue={venue} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingScreen;
