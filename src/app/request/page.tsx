"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
import Input from "@/src/components/common/input/Input";
import { Button } from "@/src/components/common/Button";
import { useRequestPackage } from "@/src/hooks/useRequestPackage";
import { toast } from "react-hot-toast";
import { RequestPackageData } from "@/src/api/services/requestServices";

const Request = () => {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<RequestPackageData>>({
    name: "",
    email: "",
    contact: undefined,
    destination: "",
    departureDate: "",
    days: undefined,
    hotelRating: undefined,
    yourMessage: ""
  });

  const { mutate: submitRequest, isPending } = useRequestPackage({
    onSuccess: () => {
      toast.success(
        "We have received your request. Our team will contact you soon!"
      );
      // Reset form
      setFormData({
        name: "",
        email: "",
        contact: undefined,
        destination: "",
        departureDate: "",
        days: undefined,
        hotelRating: undefined,
        yourMessage: ""
      });
      setSelectedRating(null);
    },
    onError: (error) => {
      toast.error(
        error.message || "Failed to submit request. Please try again."
      );
    }
  });

  const handleRatingChange = (rating: number | null) => {
    setSelectedRating((prev: number | null) => {
      const newRating = prev === rating ? null : rating;
      setFormData((prevData: Partial<RequestPackageData>) => ({
        ...prevData,
        hotelRating: newRating || undefined
      }));
      return newRating;
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    let parsedValue: string | number | undefined = value;

    if (type === "number" || name === "contact") {
      parsedValue = value ? Number(value) : undefined;
    }

    setFormData((prevData: Partial<RequestPackageData>) => ({
      ...prevData,
      [name]: parsedValue
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRating) {
      toast.error("Please select a hotel rating");
      return;
    }

    if (!formData.contact || !formData.days) {
      toast.error("Please fill in all required fields");
      return;
    }

    submitRequest(formData as RequestPackageData);
  };

  return (
    <div className="w-full">
      {/* Hero Image */}
      <div className="w-full h-[400px] md:h-[700px] lg:h-[1000px] relative">
        <Image
          src="/request.png"
          alt="request"
          layout="fill"
          objectFit="cover"
          className="rounded-none"
          priority
        />
      </div>

      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative my-20">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Request your
          </h2>
          <p className="text-3xl font-bold text-gray-800 mb-2">
            Custom Packages
          </p>
          <p className="text-gray-400 mb-1 mt-10">
            Tailor-Made Booking Customize Your
          </p>
          <p className="text-gray-400 mb-1">
            Selection with Ease and Flexibility!
          </p>
          <div className="w-[250px] h-[250px] relative mt-30">
            <Image
              src="/request-pic.png"
              alt="request-pic"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
            <Input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your Name"
              required
            />
            <Input
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Your Email"
              type="email"
              required
            />
            <Input
              name="contact"
              value={formData.contact || ""}
              onChange={handleInputChange}
              placeholder="Your Phone"
              type="number"
              required
            />
            <Input
              name="destination"
              value={formData.destination}
              onChange={handleInputChange}
              placeholder="Enter your Destination"
              required
            />
            <Input
              name="departureDate"
              value={formData.departureDate}
              onChange={handleInputChange}
              placeholder="Enter your Departure Date"
              type="date"
              required
            />
            <Input
              name="days"
              value={formData.days || ""}
              onChange={handleInputChange}
              placeholder="Enter your Days"
              type="number"
              required
            />
            <div className="p-4 rounded-xl shadow-sm bg-white">
              <p className="text-sm font-semibold mb-2">Select Hotel Rating</p>
              <div className="flex gap-4">
                {[3, 4, 5].map((rating) => (
                  <label
                    key={rating}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="accent-yellow-400"
                      checked={selectedRating === rating}
                      onChange={() => handleRatingChange(rating)}
                    />
                    {rating} Rating
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <textarea
                name="yourMessage"
                value={formData.yourMessage}
                onChange={handleInputChange}
                className="w-full p-3 border rounded-lg"
                placeholder="Your Message"
                style={{ height: "150px" }}
                required
              ></textarea>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="bg-[#FF9500] text-white py-3 px-6 rounded-md font-semibold hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "Submitting..." : "Submit Now!"}
            </Button>
          </form>
        </div>
        {/* Bottom Section */}
        <div className="max-w-6xl mt-10 flex justify-between items-center">
          <div className="text-left">
            <p className="text-lg font-medium">Still Having An Issue ?</p>
            <button className="mt-2 bg-[#20A397] text-white flex items-center gap-2 px-5 py-2 rounded-full hover:bg-opacity-90 transition">
              <FaPhoneAlt /> Book a Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Request;
