// "9glgc9r2v", "#9GLGC9R2V" and " #9GLGC9R2V " all become "#9GLGC9R2V".
// Clash tags never contain the letter O (it's always zero), so fix that too.
// Returns "" for empty input.
export function normalizeTag(raw) {
  const cleaned = String(raw ?? "")
    .trim()
    .replace(/^#/, "")
    .toUpperCase()
    .replace(/O/g, "0");

  return cleaned ? `#${cleaned}` : "";
}
