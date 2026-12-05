import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { extractFieldErrors } from "./errors";

/**
 * Maps server (DRF) field errors onto the matching form fields.
 * Returns true when at least one field error was applied, so callers can
 * avoid showing a duplicate toast.
 */
export function applyFieldErrors<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
  fields: readonly Path<TFieldValues>[],
): boolean {
  const fieldErrors = extractFieldErrors(error);
  let applied = false;

  for (const field of fields) {
    const message = fieldErrors[field];
    if (message) {
      setError(field, { type: "server", message });
      applied = true;
    }
  }

  return applied;
}
