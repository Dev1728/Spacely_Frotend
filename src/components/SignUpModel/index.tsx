"use client";
import React, { useState } from "react";
import { Input } from "../common/input/Input";
import { Button } from "../common/Button";
import DialogueBox from "../common/DialougeBox";
import { authService } from "@/src/api/services/auth.services";
import { getErrorMessage, handleApiRequest } from "@/src/api/apiUtils";
import toast from "react-hot-toast";

const SignUpModel = ({
  setIsSignupModalOpen,
  setIsLoginModalOpen,
  setIsOtpModalOpen,
  setEmail,
  email,
  setOrderId
}: {
  setIsSignupModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsLoginModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsOtpModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  email: string;
  setOrderId: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPhoneValid = /^\d{10}$/.test(phone);
  const isFormValid = firstName && lastName && email && isPhoneValid;

  const handleSubmit = async () => {
    if (!isFormValid) return;

    setLoading(true);
    setError(null);
    await handleApiRequest(
      () =>
        authService.register({
          firstName,
          lastName,
          email,
          contact: email
        }),
      {
        onSuccess: (res) => {
          if (res?.otpResponse?.orderId) {
            setOrderId(res?.otpResponse?.orderId);
          }
          setIsSignupModalOpen(false);
          setIsOtpModalOpen(true);
        },
        onError: (err) => {
          const error: string = getErrorMessage(err);
          if (error === "User already exists") {
            toast.error("User already registered. Please login.");
          } else {
            toast.error("Something went wrong");
          }
        }
      }
    );
    setLoading(false);
  };

  return (
    <DialogueBox setIsModelOpen={setIsSignupModalOpen} label="Sign Up">
      <div className="w-full max-w-sm mx-auto mb-4 mt-4 space-y-4 px-2 sm:px-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name<span className="text-red-500"> *</span>
          </label>
          <Input
            variant="withLabel"
            inputClassName="bg-[#F2F2F2] border-none"
            type="text"
            placeholder="Enter first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name<span className="text-red-500"> *</span>
          </label>
          <Input
            variant="withLabel"
            inputClassName="bg-[#F2F2F2] border-none"
            type="text"
            placeholder="Enter last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email<span className="text-red-500"> *</span>
          </label>
          <Input
            variant="withLabel"
            inputClassName="bg-[#F2F2F2] border-none"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number<span className="text-red-500"> *</span>
          </label>
          {/* <div className="flex items-center gap-2"> */}
          <Input
            variant="withLabel"
            pattern="[0-9]*"
            inputClassName="bg-[#F2F2F2] border-none"
            type="tel"
            inputMode="numeric"
            placeholder="Enter your Mobile Number"
            value={phone}
            maxLength={10}
            onChange={(e) => {
              if (/^\d{0,10}$/.test(e.target.value)) {
                setPhone(e.target.value);
              }
            }}
          />
          {/* <input
              pattern="[0-9]*"
              inputMode="numeric"
              placeholder="Enter phone number"
              className="bg-[#F2F2F2] border-none"
              value={phone}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d{0,10}$/.test(val)) {
                  setPhone(val);
                }
              }}
            /> */}
          {/* </div> */}
          {!isPhoneValid && phone !== "" && (
            <p className="text-xs text-red-500 mt-1">
              Enter valid mobile number
            </p>
          )}
        </div>

        {error && (
          <div className="text-sm text-red-500 mt-2 text-center">{error}</div>
        )}
      </div>

      <Button
        onClick={handleSubmit}
        variant="primary"
        className="w-full max-w-sm mx-auto text-sm bg-[#E18E47] text-white hover:bg-[#d37e37] focus:ring-[#E18E47] mt-6"
        fullWidth
        disabled={!isFormValid || loading}
      >
        {loading ? "Sending OTP..." : "Send OTP"}
      </Button>

      {/* Social Auth */}
      <div className="w-full max-w-sm mx-auto text-center mt-4">
        <p className="text-sm text-[#4F4F4F] mb-4">
          Or use one of these options
        </p>
        <div className="space-y-3">
          <Button
            variant="outline"
            fullWidth
            icon={<img src="/google.svg" alt="Google" />}
          >
            Continue with Google
          </Button>
        </div>
      </div>

      {/* Switch to Login */}
      <div className="text-center mt-6 text-sm">
        <p className="text-gray-800">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => {
              setIsLoginModalOpen(true);
              setIsSignupModalOpen(false);
            }}
            className="text-[#E18E47] font-medium underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </DialogueBox>
  );
};

export default SignUpModel;
