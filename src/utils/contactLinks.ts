import { LanguageCode } from '../types';

export function normalizeTelHref(phone: string): string {
  const trimmed = (phone || '').trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return 'tel:';
  return `tel:${hasPlus ? '+' : ''}${digits}`;
}

export function normalizeWhatsAppDigits(phone: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) {
    return digits.slice(2);
  }
  return digits;
}

export function buildWhatsAppHref(phone: string, message: string): string {
  const digits = normalizeWhatsAppDigits(phone);
  const encoded = encodeURIComponent(message);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildGuardianWhatsAppMessage(params: {
  language: LanguageCode;
  guardianName: string;
  studentName: string;
  amountOwed: number;
  schoolName: string;
}): string {
  const { language, guardianName, studentName, amountOwed, schoolName } = params;
  if (language === 'so') {
    return amountOwed > 0
      ? `Asalaamu Calaykum ${guardianName}, tani waa xasuusin ka socota ${schoolName} oo ku saabsan ardayga ${studentName}. Lacagta harsan waa $${amountOwed.toFixed(2)}. Fadlan nala soo xiriir haddii aad su'aal qabto.`
      : `Asalaamu Calaykum ${guardianName}, tani waa farriin ka socota ${schoolName} oo ku saabsan ardayga ${studentName}.`;
  }
  if (language === 'am') {
    return amountOwed > 0
      ? `ሰላም ${guardianName}፣ ይህ ከ${schoolName} ስለ ተማሪ ${studentName} የተላከ መልዕክት ነው። የቀረው ክፍያ $${amountOwed.toFixed(2)} ነው። እባክዎ ያነጋግሩን።`
      : `ሰላም ${guardianName}፣ ይህ ከ${schoolName} ስለ ተማሪ ${studentName} የተላከ መልዕክት ነው።`;
  }
  return amountOwed > 0
    ? `Assalamu Alaikum ${guardianName}, this is a fee reminder from ${schoolName} regarding ${studentName}. Outstanding balance: $${amountOwed.toFixed(2)}. Please reach out if you need assistance.`
    : `Assalamu Alaikum ${guardianName}, this is a message from ${schoolName} regarding ${studentName}.`;
}
