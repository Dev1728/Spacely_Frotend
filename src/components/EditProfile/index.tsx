import React, { useState } from "react";
import Input from "../common/input/Input";
import { Button } from "../common/Button";
import toast from "react-hot-toast";
import { useUpdateProfile } from "@/src/hooks/useUpdateProfile";

export default function EditProfileForm() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user: any =
    typeof window !== "undefined" ? localStorage.getItem("user") : "";
  const userParse = user ? JSON.parse(user) : "";
  const [formData, setFormData] = useState({
    firstName: userParse?.firstName ?? "",
    lastName: userParse?.lastName ?? "",
    mobile: userParse?.userContact.contact ?? "",
    address: userParse?.address ?? ""
  });
  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName?.charAt(0) || ""}${
      lastName?.charAt(0) || ""
    }`.toUpperCase();
  };

  const { mutate: updateProfile, isPending } = useUpdateProfile({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onSuccess: (data: any) => {
      localStorage.setItem("user", JSON.stringify(data?.data));
      toast.success("Profile updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update profile");
    }
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      updateProfile({
        userId: userParse._id,
        data: formData
      });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Profile update error:", error);
      toast.error("An unexpected error occurred");
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 sm:p-6 lg:p-8 shadow-sm">
      <div className="flex items-center justify-center sm:justify-start gap-[14px]">
        <div className="shadow-custom flex flex-col items-center rounded-lg p-4">
          <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-black text-lg sm:text-xl text-white">
            {getInitials(userParse?.firstName, userParse?.lastName)}
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-[20px] sm:mt-[28px] mb-[20px] sm:mb-[28px]">
          <Input
            name="firstName"
            placeholder="first name"
            value={formData.firstName}
            onChange={handleChange}
          />

          <Input
            name="lastName"
            placeholder="last name"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-[20px] sm:mb-[28px]">
          <Input
            name="mobile"
            placeholder="Mobile no"
            value={formData.mobile}
            onChange={handleChange}
            disabled
          />

          <Input
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          {/* <Button
            variant="outline"
            className="border-none text-[#FF851B] bg-[#FFDDC1] px-[30px] sm:px-[50px] w-full sm:w-auto"
          >
            Reset
          </Button> */}

          <Button
            variant="primary"
            className="px-[30px] sm:px-[50px] w-full sm:w-auto"
          >
            {isPending ? "Applying" : "Apply"}
          </Button>
        </div>
      </form>
    </div>
  );
}
