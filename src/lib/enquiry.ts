export const ENQUIRY_STORAGE_KEY = "ava-enquiry-basket";

export type EnquiryLine = {
  id: string;
  qty: number;
};

export function readEnquiry(): EnquiryLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ENQUIRY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as EnquiryLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (line) =>
          line &&
          typeof line.id === "string" &&
          Number.isFinite(line.qty) &&
          line.qty > 0,
      )
      .map((line) => ({ id: line.id, qty: Math.min(999, Math.floor(line.qty)) }));
  } catch {
    return [];
  }
}

export function writeEnquiry(lines: EnquiryLine[]) {
  window.localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event("ava-enquiry-change"));
}
