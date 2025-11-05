import { toast } from "react-hot-toast";

// This variable will be set by the openLoginModal function
let globalSetIsLoginModalOpen: ((value: boolean) => void) | null = null;

// Function to set the login modal opener function
export const setLoginModalOpener = (setter: (value: boolean) => void) => {
  globalSetIsLoginModalOpen = setter;
};

export const checkUserAuth = () => {
  if (typeof window === "undefined") return false;

  const user = localStorage.getItem("user");
  if (!user) {
    toast.error("Please login to continue");
    return false;
  }
  return true;
};

export const handleAuthenticatedAction = (
  action: () => void,
  message: string = "Please login to continue"
) => {
  if (typeof window === "undefined") return;

  const user = localStorage.getItem("user");
  if (!user) {
    toast.error(message);
    // Open login modal if the setter function is available
    if (globalSetIsLoginModalOpen) {
      globalSetIsLoginModalOpen(true);
    }
    return;
  }
  action();
};
