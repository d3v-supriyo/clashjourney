// Returns "" for empty input.
export function normalizeTag(raw) {
  const cleaned = String(raw ?? "")
    .trim()
    .replace(/^#/, "")
    .toUpperCase()
    .replace(/O/g, "0");

  return cleaned ? `#${cleaned}` : "";
}
