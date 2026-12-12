import type { ChangeEvent, ClipboardEvent } from "react";
import { NumberInput, type NumberInputProps } from "@mantine/core";
import { toEnglishDigits } from "@/lib/jalali";

/**
 * Mantine NumberInput wrapper that converts Persian (۰-۹) and Arabic-Indic (٠-٩)
 * digits into ASCII digits (0-9) on both typing and pasting before
 * Mantine / react-number-format parses them.
 */
export function AmountInput({
  allowDecimal,
  allowedDecimalSeparators,
  onChangeCapture,
  onPasteCapture,
  ...props
}: NumberInputProps) {
  const handleChangeCapture = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const normalized = toEnglishDigits(input.value);

    if (normalized !== input.value) {
      const start = input.selectionStart;
      const end = input.selectionEnd;
      input.value = normalized;
      if (start !== null && end !== null) {
        input.setSelectionRange(start, end);
      }
    }

    onChangeCapture?.(event);
  };

  const handlePasteCapture = (event: ClipboardEvent<HTMLInputElement>) => {
    onPasteCapture?.(event);
    if (event.defaultPrevented) return;

    const pastedText = event.clipboardData.getData("text");
    const normalized = toEnglishDigits(pastedText);
    if (normalized === pastedText) return;

    // Intercept before Mantine's handlePaste runs normalizePastedValue on
    // non-ASCII digits (which otherwise misclassifies `,` as a decimal point).
    event.preventDefault();
    event.stopPropagation();

    const input = event.currentTarget;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    const nextValue =
      input.value.slice(0, start) + normalized + input.value.slice(end);

    Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    )?.set?.call(input, nextValue);

    const nextCaret = start + normalized.length;
    input.setSelectionRange(nextCaret, nextCaret);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };

  return (
    <NumberInput
      {...props}
      allowDecimal={allowDecimal}
      allowedDecimalSeparators={
        allowedDecimalSeparators ?? (allowDecimal === false ? [] : undefined)
      }
      onChangeCapture={handleChangeCapture}
      onPasteCapture={handlePasteCapture}
    />
  );
}
