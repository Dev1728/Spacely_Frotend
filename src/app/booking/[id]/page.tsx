"use client";
import CheckoutDetailsCard from "@/src/components/checkout-details-card";
import ConfirmVisit from "@/src/components/confirm-visit";
import ImportantInfo from "@/src/components/important-info";
import PriceDetails from "@/src/components/price-details";
import { useConfirmBooking } from "@/src/hooks/useConfirmBooking";
import { useVenueDetails } from "@/src/hooks/useVenueDetails";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

interface BookingFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  dateOfBirth: string;
  gender: string;
  specialInstructions?: string;
}

const BookingScreen = () => {
  const [showDialogue, setShowDialogue] = useState(false);

  const [gender, setGender] = useState<string>("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { id }: any = useParams();
  const { data: venue } = useVenueDetails(id as string);

  const genderOptions = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
    { value: "Other", label: "Other" }
  ];
  const { mutate: confirmBooking, isPending } = useConfirmBooking({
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
  const handleSubmit = (values: BookingFormValues) => {
    confirmBooking({
      spaceId: id,
      data: values
    });
  };

  return (
    <div className="bg-[##F2F5FC] py-6 sm:py-8 lg:py-10">
      <div className="max-w-[1440px] px-4 sm:px-6 lg:px-8 mx-auto">
        <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-inter-bold mb-4 sm:mb-6">
          Secure Your Reservation:
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2">
            <ConfirmVisit
              showDialogue={showDialogue}
              setShowDialogue={setShowDialogue}
              title="Confirm Booking Details"
              gender={gender}
              setGender={setGender}
              genderOptions={genderOptions}
              onSubmit={handleSubmit}
              isPending={isPending}
              venueName={venue?.venueName}
            />
            <ImportantInfo />
          </div>

          <div className="lg:col-span-1">
            <CheckoutDetailsCard venue={venue} />
            <PriceDetails venue={venue} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingScreen;
