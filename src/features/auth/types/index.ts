// ─────────────────────────────────────────────
// Shared
// ─────────────────────────────────────────────

export interface AuthTokens {
  access: string;
  refresh: string;
}

/** کاربر فعلی؛ تنها منبع این نوع در کل پروژه */
export interface CurrentUser {
  id: number;
  email: string | null;
  full_name: string | null;
  profile_picture: string | null;
  is_guest: boolean;
  created_at: string;
}

// ─────────────────────────────────────────────
// Guest
// ─────────────────────────────────────────────

export interface GuestLoginResponse {
  message: string;
  tokens: AuthTokens;
  is_guest: true;
}

// ─────────────────────────────────────────────
// OTP Request
// ─────────────────────────────────────────────

export interface RequestOTPPayload {
  email: string;
}

export interface RequestOTPResponse {
  message: string;
}

// ─────────────────────────────────────────────
// OTP Verify
// ─────────────────────────────────────────────

export interface VerifyOTPPayload {
  email: string;
  code: string;
}

/** New user: no tokens issued, only a short-lived registration ticket */
export interface VerifyOTPNewUserResponse {
  message: string;
  is_new_user: true;
  registration_ticket: string;
}

/** Existing user: logged in directly with tokens */
export interface VerifyOTPExistingUserResponse {
  message: string;
  is_new_user: false;
  tokens: AuthTokens;
}

export type VerifyOTPResponse =
  VerifyOTPNewUserResponse | VerifyOTPExistingUserResponse;

// ─────────────────────────────────────────────
// Registration Complete
// ─────────────────────────────────────────────

export interface CompleteRegistrationPayload {
  registration_ticket: string;
  full_name: string;
  profile_picture?: File | null;
}

export interface CompleteRegistrationResponse {
  message: string;
  tokens: AuthTokens;
  user: CurrentUser;
}

// ─────────────────────────────────────────────
// Logout / Me
// ─────────────────────────────────────────────
export interface LogoutResponse {
  message: string;
}

/** فقط نام نمایشی از طریق `auth/me/` قابل تغییر است */
export interface UpdateCurrentUserPayload {
  full_name: string;
}

/** پاسخ `auth/me/profile-image/` */
export interface ProfileImage {
  profile_picture: string | null;
}
