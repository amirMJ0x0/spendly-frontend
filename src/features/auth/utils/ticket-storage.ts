// src/features/auth/utils/ticketStorage.ts

const TICKET_KEY = "registration_ticket";
const EMAIL_KEY = "auth_email";

export const authStorage = {
  getTicket: (): string | null => {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem(TICKET_KEY);
  },
  setTicket: (ticket: string): void => {
    sessionStorage.setItem(TICKET_KEY, ticket);
  },
  removeTicket: (): void => {
    sessionStorage.removeItem(TICKET_KEY);
  },

  getEmail: (): string | null => {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem(EMAIL_KEY);
  },
  setEmail: (email: string): void => {
    sessionStorage.setItem(EMAIL_KEY, email);
  },
  removeEmail: (): void => {
    sessionStorage.removeItem(EMAIL_KEY);
  },

  clearAll: (): void => {
    sessionStorage.removeItem(TICKET_KEY);
    sessionStorage.removeItem(EMAIL_KEY);
  },
};
