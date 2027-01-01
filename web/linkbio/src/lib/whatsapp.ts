export function normalizeBrazilWhatsApp(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 10 || digits.length === 11) {
    return `55${digits}`;
  }
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) {
    return digits;
  }
  throw new Error(`Invalid Brazilian WhatsApp number: "${rawPhone}"`);
}

export function buildWhatsAppLink(phone: string, message: string): string {
  const normalized = normalizeBrazilWhatsApp(phone);
  const trimmed = message.trim();
  if (!trimmed) {
    return `https://wa.me/${normalized}`;
  }
  return `https://wa.me/${normalized}?text=${encodeURIComponent(trimmed)}`;
}
