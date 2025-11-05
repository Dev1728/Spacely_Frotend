import axiosClient from "../axiosClient";

const BASE_URL = "http://13.202.250.7:3002/api/v3";

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  address?: string;
  email?: string;
  state?: string;
  city?: string;
  zipCode?: string;
}

export interface UserProfile {
  userContact: {
    contact: string;
  };
  _id: string;
  firstName: string;
  lastName: string;
  address: string;
  activityStatus: string;
  accountStatus: string;
  lastActive: string;
  createdAt: string;
  updatedAt: string;
  token: string;
}

export const updateUserProfile = async (
  userId: string,
  data: UpdateProfileData
): Promise<UserProfile> => {
  const response = await axiosClient.put(
    `${BASE_URL}/user/update/${userId}`,
    data
  );

  return response.data;
};

export const confirmBooking = async (
  spaceId: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> => {
  const response = await axiosClient.post(
    `${BASE_URL}/booking/confirmBooking/${spaceId}`,
    data
  );

  return response.data;
};

export const confirmVisit = async (
  spaceId: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> => {
  const response = await axiosClient.post(`${BASE_URL}/visit/${spaceId}`, data);

  return response.data;
};
