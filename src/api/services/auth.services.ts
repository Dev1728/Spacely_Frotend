import axiosClient from "../axiosClient";
import { AUTH_ENDPOINTS } from "../endpoints";

export const authService = {
  login: async (email: string) => {
    const response = await axiosClient.post(AUTH_ENDPOINTS.LOGIN, {
      email
    });
    return response.data.data;
  },

  register: async (userData: {
    firstName: string;
    lastName: string;
    email: string;
    contact: string;
  }) => {
    const response = await axiosClient.post(AUTH_ENDPOINTS.REGISTER, userData);
    return response.data.data;
  },

  verifyOtp: async (payload: {
    otp: string;
    email: string;
    orderId: string;
  }) => {
    const response = await axiosClient.post(AUTH_ENDPOINTS.VERIFYOTP, payload);
    return response.data;
  }

  //   logout: async () => {
  //     const response = await axiosClient.post(AUTH_ENDPOINTS.LOGOUT);
  //     return response.data;
  //   },

  //   forgotPassword: async (email: string) => {
  //     const response = await axiosClient.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, {
  //       email
  //     });
  //     return response.data;
  //   },

  //   resetPassword: async (token: string, newPassword: string) => {
  //     const response = await axiosClient.post(AUTH_ENDPOINTS.RESET_PASSWORD, {
  //       token,
  //       newPassword
  //     });
  //     return response.data;
  //   }
};
