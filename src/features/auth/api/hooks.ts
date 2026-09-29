import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "./index";
import type {
  RequestOTPPayload,
  RequestOTPResponse,
  VerifyOTPPayload,
  VerifyOTPResponse,
  CompleteRegistrationPayload,
  CompleteRegistrationResponse,
  UserProfile,
  GuestLoginResponse,
} from "../types";

export const AUTH_KEYS = {
  user: ["auth", "me"] as const,
};

// ─────────────────────────────────────────────
// Queries
// ─────────────────────────────────────────────

export const useUser = () => {
  return useQuery<UserProfile>({
    queryKey: AUTH_KEYS.user,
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
        queryClient.invalidateQueries({ queryKey: AUTH_KEYS.user });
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
      queryClient.invalidateQueries({ queryKey: AUTH_KEYS.user });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.setQueryData(AUTH_KEYS.user, null);
    },
  });
};
