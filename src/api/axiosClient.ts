"use client";
/* eslint-disable no-console */
import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse
} from "axios";
import toast from "react-hot-toast";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://13.202.250.7:3002";

const axiosClient: AxiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const user =
      typeof window !== "undefined" ? localStorage.getItem("user") : "";
    if (user) {
      const token = JSON.parse(user);
      config.headers.set("Authorization", `Bearer ${token.token}`);
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("user");
          window.location.href = "/search-result";
          toast.error("Please Login to access this page");
        }
      }
    } else if (error.request) {
      console.error("No response received from server");
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
