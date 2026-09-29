import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface RegistrationState {
  ticket: string | null;
  email: string | null;
  setTicket: (ticket: string, email: string) => void;
  clear: () => void;
}

/**
 * Stores the short-lived registration ticket in sessionStorage.
 * - Survives page reloads within the same tab
 * - Cleared automatically when the tab is closed
 */
export const useRegistrationStore = create<RegistrationState>()(
  persist(
    (set) => ({
      ticket: null,
      email: null,
      setTicket: (ticket, email) => set({ ticket, email }),
      clear: () => set({ ticket: null, email: null }),
    }),
    {
      name: "spendly-registration",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);