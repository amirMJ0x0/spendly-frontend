import type { QueryClient } from "@tanstack/react-query";
import { redirect } from "@tanstack/react-router";
import { apiClient } from "@/lib/axios";
import { queryKeys } from "@/lib/query-keys";
import type { CurrentUser } from "@/components/layout/types";

export async function fetchCurrentUser(): Promise<CurrentUser> {
  const { data } = await apiClient.get<CurrentUser>("auth/me/");
  return data;
}

export async function requireAuthenticatedUser(params: {
  queryClient: QueryClient;
  redirectTo: string;
}): Promise<CurrentUser> {
  try {
    const user = await params.queryClient.query({
      queryKey: queryKeys.user.me(),
      queryFn: fetchCurrentUser,
      staleTime: "static",
    });

    if (!user) {
      throw redirect({
        to: "/auth/login",
        search: { redirect: params.redirectTo },
      });
    }

    return user;
  } catch (error) {
    if (error && typeof error === "object" && "to" in error) {
      throw error;
    }

    throw redirect({
      to: "/auth/login",
      search: { redirect: params.redirectTo },
    });
  }
}
