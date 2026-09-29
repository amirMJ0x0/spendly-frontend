import { AxiosError } from "axios";

/**
 * Standard DRF error shape:
 * - Field-level: { email: ["..."] }
 * - Object-level: { non_field_errors: ["..."] }
 * - Generic: { detail: "..." }
 */
export type DRFErrorResponse = Record<string, string[] | string>;

/**
 * Extracts a single human-readable message from a DRF error response.
 * Priority: non_field_errors > detail > first field error
 */
export function extractErrorMessage(error: unknown): string {
  if (error instanceof AxiosError && error.response?.data) {
    const data = error.response.data as DRFErrorResponse;

    // 1) non_field_errors (object-level errors)
    if (Array.isArray(data.non_field_errors) && data.non_field_errors.length) {
      return data.non_field_errors[0];
    }

    // 2) detail (auth/permission errors)
    if (typeof data.detail === "string") {
      return data.detail;
    }

    // 3) first available field error
    for (const value of Object.values(data)) {
      if (Array.isArray(value) && value.length) return value[0];
      if (typeof value === "string") return value;
    }
  }

  if (error instanceof Error) return error.message;

  return "An unknown error occurred.";
}

/**
 * Returns field-level errors for inline display next to inputs.
 * Shape: { fieldName: "first error message" }
 */
export function extractFieldErrors(error: unknown): Record<string, string> {
  if (!(error instanceof AxiosError) || !error.response?.data) return {};

  const data = error.response.data as DRFErrorResponse;
  const fieldErrors: Record<string, string> = {};

  for (const [key, value] of Object.entries(data)) {
    if (key === "non_field_errors" || key === "detail") continue;
    if (Array.isArray(value) && value.length) fieldErrors[key] = value[0];
    else if (typeof value === "string") fieldErrors[key] = value;
  }

  return fieldErrors;
}
