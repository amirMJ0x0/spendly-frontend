import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { authApi } from "./index";
import type {
  RequestOTPPayload,
  RequestOTPResponse,
  VerifyOTPPayload,
  VerifyOTPResponse,
  CompleteRegistrationPayload,
  CompleteRegistrationResponse,
  CurrentUser,
  GuestLoginResponse,
  LogoutResponse,
  UpdateCurrentUserPayload,
  ProfileImage,
} from "../types";

// ─────────────────────────────────────────────
// Queries
// ─────────────────────────────────────────────

export const useUser = () => {
  return useQuery<CurrentUser>({
    queryKey: queryKeys.user.me(),
    queryFn: authApi.getMe,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// ─────────────────────────────────────────────
// Mutations
// ─────────────────────────────────────────────

export const useGuestLogin = () => {
  return useMutation<GuestLoginResponse, Error, null>({
    mutationFn: authApi.guestLogin,
  });
};

export const useRequestOTP = () => {
  return useMutation<RequestOTPResponse, Error, RequestOTPPayload>({
    mutationFn: authApi.requestOTP,
  });
};

export const useVerifyOTP = () => {
  const queryClient = useQueryClient();

  return useMutation<VerifyOTPResponse, Error, VerifyOTPPayload>({
    mutationFn: authApi.verifyOTP,
    onSuccess: (data) => {
      // Existing user logged in → invalidate cached user data
      if (!data.is_new_user) {
        queryClient.invalidateQueries({ queryKey: queryKeys.user.me() });
      }
    },
  });
};

export const useCompleteRegistration = () => {
  const queryClient = useQueryClient();

  return useMutation<
    CompleteRegistrationResponse,
    Error,
    CompleteRegistrationPayload
  >({
    mutationFn: authApi.completeRegistration,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.me() });
    },
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation<CurrentUser, Error, UpdateCurrentUserPayload>({
    mutationFn: authApi.updateMe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.all });
    },
  });
};

export const useUpdateProfileImage = () => {
  const queryClient = useQueryClient();

  return useMutation<ProfileImage, Error, File>({
    mutationFn: authApi.updateProfileImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.all });
    },
  });
};

export const useRemoveProfileImage = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: authApi.removeProfileImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.all });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation<LogoutResponse, Error, void>({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.clear();
    },
  });
};
