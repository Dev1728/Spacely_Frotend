"use client";

import React, { useRef, useState } from "react";
import { Button } from "../common/Button";
import { Input } from "../common/input/Input";
import DialogueBox from "../common/DialougeBox";
import { authService } from "@/src/api/services/auth.services";
import toast from "react-hot-toast";

const OtpVerificationModal = ({
  setIsOtpModalOpen,
  email,
  orderId,
  setPhoneNumber
}: {
  setIsOtpModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  email: string;
  orderId: string;
  setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otpValues, setOtpValues] = useState(Array(4).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    if (/^\d?$/.test(value)) {
      const updated = [...otpValues];
      updated[index] = value;
      setOtpValues(updated);

      if (value && index < otpRefs.current.length - 1) {
        otpRefs.current[index + 1]?.focus();
      } else if (!value && index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }
  };

  const isOtpComplete = otpValues.every((digit) => digit !== "");
  const fullOtp = otpValues.join("");

  const handleVerifyOtp = async () => {
    if (!isOtpComplete) return;

    setLoading(true);
    setError(null);

    try {
      const res = await authService.verifyOtp({
        otp: fullOtp,
        email: email,
        orderId: orderId
      });
      localStorage.setItem("user", JSON.stringify(res?.data?.User));
      setIsOtpModalOpen(false);
      setPhoneNumber("");
      toast.success("Login successful");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err?.response?.data?.message || "Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogueBox setIsModelOpen={setIsOtpModalOpen} label="Verify OTP">
      <div className="flex mb-[30px] gap-[10px] !w-[260px]">
        {[0, 1, 2, 3].map((_, index) => (
          <Input
            key={index}
            variant="withoutLabel"
            type="text"
            maxLength={1}
            value={otpValues[index]}
            inputRef={(el: HTMLInputElement | null) => {
              otpRefs.current[index] = el;
            }}
            onChange={(e) => handleChange(index, e)}
            inputClassName="w-12 h-12 border border-gray-300 text-center rounded-md text-xl focus:outline-none focus:ring-2 focus:ring-[#E18E47]"
            wrapperClassName="m-0"
          />
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-500 text-center mb-2">{error}</p>
      )}

      <Button
        variant="primary"
        className="w-full max-w-sm text-sm bg-[#E18E47] text-white hover:bg-[#d37e37] focus:ring-[#E18E47] mb-5"
        fullWidth
        size="lg"
        disabled={!isOtpComplete || loading}
        onClick={handleVerifyOtp}
      >
        {loading ? "Verifying..." : "Continue"}
      </Button>

      <div className="w-full sm:w-[360px] text-xs sm:text-sm text-gray-700 leading-relaxed text-center sm:text-left">
        By creating an account, you agree with our
        <span className="mx-1 text-[#E18E47] font-inter-medium cursor-pointer hover:underline">
          Terms and Conditions
        </span>
        and
        <span className="ml-1 text-[#E18E47] font-inter-medium cursor-pointer hover:underline">
          Privacy Statement
        </span>
        .
      </div>
    </DialogueBox>
  );
};

export default OtpVerificationModal;
