import type { InstagramContact, WhatsAppContact } from "@/types/portfolio";

export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function buildWhatsAppUrl(contact: WhatsAppContact): string {
  const number = sanitizePhoneNumber(contact.number);
  const text = encodeURIComponent(contact.message);
  return `https://wa.me/${number}?text=${text}`;
}

export function buildInstagramUrl(contact: InstagramContact): string {
  if (contact.url.startsWith("https://")) {
    return contact.url;
  }

  const handle = contact.handle.replace(/^@/, "");
  return `https://instagram.com/${handle}`;
}

export function formatInstagramHandle(handle: string): string {
  const normalized = handle.replace(/^@/, "");
  return `@${normalized}`;
}

export function formatWhatsAppNumber(rawNumber: string): string {
  const digits = sanitizePhoneNumber(rawNumber);

  if (digits.startsWith("55") && digits.length >= 12) {
    const country = digits.slice(0, 2);
    const area = digits.slice(2, 4);
    const local = digits.slice(4);

    if (local.length === 9) {
      return `+${country} (${area}) ${local.slice(0, 5)}-${local.slice(5)}`;
    }

    if (local.length === 8) {
      return `+${country} (${area}) ${local.slice(0, 4)}-${local.slice(4)}`;
    }
  }

  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  return rawNumber;
}
