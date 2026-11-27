/** Formats any input into "+998 90 123 45 67" progressively while typing. */
export function formatUzPhone(input: string): string {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("998")) digits = digits.slice(3);
  digits = digits.slice(0, 9);

  const parts = [
    digits.slice(0, 2),
    digits.slice(2, 5),
    digits.slice(5, 7),
    digits.slice(7, 9),
  ].filter(Boolean);

  return parts.length ? `+998 ${parts.join(" ")}` : "+998 ";
}

export const UZ_PHONE_REGEX = /^\+998 \d{2} \d{3} \d{2} \d{2}$/;
