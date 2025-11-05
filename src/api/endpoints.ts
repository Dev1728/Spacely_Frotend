const API_VERSION = "/api/v3";

export const AUTH_ENDPOINTS = {
  LOGIN: `${API_VERSION}/user/login`,
  REGISTER: `${API_VERSION}/user/signup`,
  VERIFYOTP: `${API_VERSION}/user/verifyotp`,
  LOGOUT: `${API_VERSION}/user/logout`,
  REFRESH_TOKEN: `${API_VERSION}/user/refresh-token`,
  FORGOT_PASSWORD: `${API_VERSION}/user/forgot-password`,
  RESET_PASSWORD: `${API_VERSION}/user/reset-password`
};
