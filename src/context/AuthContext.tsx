"use client";
import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect
} from "react";

interface AuthContextType {
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  orderId: string;
  setOrderId: React.Dispatch<React.SetStateAction<string>>;
  isOtpModalOpen: boolean;
  setIsOtpModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isSignupModalOpen: boolean;
  setIsSignupModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [orderId, setOrderId] = useState("");
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const user: any =
      typeof window !== "undefined" ? localStorage.getItem("user") : "";
    const userParse = user ? JSON.parse(user) : "";
    const isLoggedIn = typeof window !== "undefined" ? userParse?.token : "";
    setIsLoggedIn(!!isLoggedIn);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoginModalOpen,
        setIsLoginModalOpen,
        email,
        setEmail,
        orderId,
        setOrderId,
        isOtpModalOpen,
        setIsOtpModalOpen,
        isSignupModalOpen,
        setIsSignupModalOpen,
        isLoggedIn,
        setIsLoggedIn
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
