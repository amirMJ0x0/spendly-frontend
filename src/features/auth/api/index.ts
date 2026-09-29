import { apiClient } from "@/lib/axios";
import type {
  RequestOTPPayload,
  RequestOTPResponse,
  VerifyOTPPayload,
  VerifyOTPResponse,
  CompleteRegistrationPayload,
  CompleteRegistrationResponse,
  UserProfile,
  LogoutResponse,
  GuestLoginResponse,
} from "../types";

export const authApi = {
  guestLogin: async () => {
    const { data } = await apiClient.post<GuestLoginResponse>("v1/auth/guest/");
    return data;
  },
  requestOTP: async (payload: RequestOTPPayload) => {
    const { data } = await apiClient.post<RequestOTPResponse>(
      "v1/auth/otp/request/",
      payload,
    );
    return data;
  },

  verifyOTP: async (payload: VerifyOTPPayload) => {
    const { data } = await apiClient.post<VerifyOTPResponse>(
      "v1/auth/otp/verify/",
      payload,
    );
    return data;
  },

  completeRegistration: async ({
    registration_ticket,
    full_name,
    profile_picture,
  }: CompleteRegistrationPayload) => {
    const formData = new FormData();
    formData.append("registration_ticket", registration_ticket);
    formData.append("full_name", full_name);
    if (profile_picture) formData.append("profile_picture", profile_picture);

    const { data } = await apiClient.post<CompleteRegistrationResponse>(
      "v1/auth/registration/complete/",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    return data;
  },

  getMe: async () => {
    const { data } = await apiClient.get<UserProfile>("v1/auth/me/");
    return data;
  },

  logout: async () => {
    const { data } = await apiClient.post<LogoutResponse>("v1/auth/logout/");
    return data;
  },
};
