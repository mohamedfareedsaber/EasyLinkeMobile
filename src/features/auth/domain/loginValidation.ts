/**
 * Pure validation for patient authentication fields.
 */
export type LoginValidationError = {
  field?: 'nationalId' | 'mobile' | 'otp';
  message: string;
} | null;

export function validateNationalId(nationalId: string): string | null {
  const digits = nationalId.replace(/\D/g, '');
  if (!digits) {
    return 'يرجى إدخال الرقم القومي';
  }
  if (digits.length !== 14) {
    return 'الرقم القومي يجب أن يتكون من 14 رقمًا';
  }
  return null;
}

export function validateMobile(mobile: string): string | null {
  const digits = mobile.replace(/\D/g, '');
  if (!digits) {
    return 'يرجى إدخال رقم الهاتف المحمول';
  }
  if (digits.length !== 11 || !/^(010|011|012|015)/.test(digits)) {
    return 'رقم الموبايل يجب أن يبدأ بـ 01 ويتكون من 11 رقمًا';
  }
  return null;
}

export function validateOtp(otp: string): string | null {
  const trimmed = otp.trim();
  if (!trimmed) {
    return 'يرجى إدخال رمز التحقق';
  }
  if (trimmed.length < 4) {
    return 'رمز التحقق غير مكتمل';
  }
  return null;
}
