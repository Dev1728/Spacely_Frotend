"use client";
import React, { useState } from "react";
import { Input } from "../common/input/Input";
import { Button } from "../common/Button";
import DialogueBox from "../common/DialougeBox";
import { getErrorMessage, handleApiRequest } from "../../api/apiUtils";
import { authService } from "@/src/api/services/auth.services";

const LoginModel = ({
  setIsLoginModalOpen,
  setOrderId,
  setIsOtpModalOpen,
  setEmail,
  email,
  setIsSignupModalOpen
}: {
  setIsLoginModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setOrderId: React.Dispatch<React.SetStateAction<string>>;
  setIsOtpModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  email: string;
  setIsSignupModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // const [emailTouched, setEmailTouched] = useState(false);

  const strongEmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const isValidEmail = strongEmailRegex.test(email);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) setError(null); // clear error when typing
  };

  const handleEmailBlur = () => {
    // setEmailTouched(true);
    if (!isValidEmail) {
      setError("Please enter a valid email address.");
    }
  };

  const handleSubmit = async () => {
    if (!isValidEmail) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    setError(null);

    await handleApiRequest(() => authService.login(email), {
      onSuccess: (res) => {
        setOrderId(res?.orderId);
        setIsLoginModalOpen(false);
        setIsOtpModalOpen(true);
      },
      onError: (err) => {
        setError(getErrorMessage(err));
        setError("User not registered. Redirecting to sign up...");
        setTimeout(() => {
          setIsLoginModalOpen(false);
          setIsSignupModalOpen(true);
        }, 2500);
      }
    });

    setIsLoading(false);
  };

  return (
    <DialogueBox setIsModelOpen={setIsLoginModalOpen} label="Log in">
      {error && (
        <div
          className={`w-full max-w-sm mb-4 p-3 rounded text-sm ${
            error.includes("not registered")
              ? "bg-yellow-100 text-yellow-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {error}
        </div>
      )}

      <div className="w-full max-w-sm mb-4 mt-4 flex gap-2 items-end">
        <Input
          inputClassName="bg-[#F2F2F2] border border-[#E0E0E0]"
          variant="withLabel"
          label="Email"
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}
        />
      </div>

      <div className="w-full max-w-sm mb-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={isSignedIn}
            onChange={() => setIsSignedIn(!isSignedIn)}
            className="w-4 h-4 text-blue-600 bg-[#FFFFFF] border-[#BDBDBD] rounded-[5px] focus:ring-blue-500"
          />
          <label className="text-sm text-[#4F4F4F]">Keep me signed in</label>
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        fullWidth
        disabled={!isValidEmail || isLoading}
      >
        {isLoading ? "Processing..." : "Send OTP"}
      </Button>

      <div className="w-full max-w-sm text-center mt-[15px]">
        <p className="text-sm text-[#4F4F4F]">Or use one of these options</p>

        <Button
          variant="outline"
          fullWidth
          icon={<img src="/google.svg" alt="Google" />}
          className="my-[12px]"
        >
          Continue with Google
        </Button>
      </div>

      <div className="text-center mt-4 text-sm">
        <p className="text-gray-800">
          Don&apos;t have an account?{" "}
          <a
            href="#"
            onClick={() => {
              setIsLoginModalOpen(false);
              setIsSignupModalOpen(true);
            }}
            className="text-[#E18E47]"
          >
            Sign up
          </a>
        </p>
      </div>
    </DialogueBox>
  );
};

export default LoginModel;
