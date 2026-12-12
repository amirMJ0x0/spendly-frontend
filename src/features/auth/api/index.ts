import { apiClient } from "@/lib/axios";
import type {
  RequestOTPPayload,
  RequestOTPResponse,
  VerifyOTPPayload,
  VerifyOTPResponse,
  CompleteRegistrationPayload,
  CompleteRegistrationResponse,
  CurrentUser,
  LogoutResponse,
  GuestLoginResponse,
  UpdateCurrentUserPayload,
  ProfileImage,
} from "../types";

export const authApi = {
  guestLogin: async () => {
    const { data } = await apiClient.post<GuestLoginResponse>("auth/guest/");
    return data;
  },
  requestOTP: async (payload: RequestOTPPayload) => {
    const { data } = await apiClient.post<RequestOTPResponse>(
      "auth/otp/request/",
      payload,
    );
    return data;
  },

  verifyOTP: async (payload: VerifyOTPPayload) => {
    const { data } = await apiClient.post<VerifyOTPResponse>(
      "auth/otp/verify/",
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
      "auth/registration/complete/",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    return data;
  },

  getMe: async () => {
    const { data } = await apiClient.get<CurrentUser>("auth/me/");
    return data;
  },

  updateMe: async (payload: UpdateCurrentUserPayload) => {
    const { data } = await apiClient.patch<CurrentUser>("auth/me/", payload);
    return data;
  },

  updateProfileImage: async (file: File) => {
    const formData = new FormData();
    formData.append("profile_picture", file);

    const { data } = await apiClient.patch<ProfileImage>(
      "auth/me/profile-image/",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    return data;
  },

  removeProfileImage: async () => {
    await apiClient.delete("auth/me/profile-image/");
  },

  logout: async () => {
    const { data } = await apiClient.post<LogoutResponse>("auth/logout/");
    return data;
  },
};
