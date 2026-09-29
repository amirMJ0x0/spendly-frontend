import { createFileRoute, redirect } from "@tanstack/react-router";
import { CompleteRegistrationForm } from "@/features/auth";
import { useRegistrationStore } from "@/features/auth/store/registration.store";

export const Route = createFileRoute("/auth/complete-registration")({
  beforeLoad: () => {
    // beforeLoad runs outside React, so read the store directly
    const ticket = useRegistrationStore.getState().ticket;

    if (!ticket) {
      throw redirect({ to: "/auth/login" });
    }
  },
  component: CompleteRegistrationForm,
});