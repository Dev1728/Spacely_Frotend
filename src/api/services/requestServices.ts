import axios from "axios";

const BASE_URL = "http://13.202.250.7:3002/api/v3";

export interface RequestPackageData {
  name: string;
  email: string;
  contact: number;
  destination: string;
  departureDate: string;
  days: number;
  hotelRating: number;
  yourMessage: string;
}

export interface ContactUsData {
  name: string;
  email: string;
  message: string;
  contact: string;
}

export interface RequestPackageResponse {
  success: boolean;
  message: string;
}

export const createRequestPackage = async (
  data: RequestPackageData
): Promise<RequestPackageResponse> => {
  const response = await axios.post(`${BASE_URL}/request-packager`, data, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  return response.data;
};

export const contactUs = async (
  data: ContactUsData
): Promise<RequestPackageResponse> => {
  const response = await axios.post(`${BASE_URL}/contactus`, data, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  return response.data;
};
