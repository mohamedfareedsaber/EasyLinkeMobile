/**
 * Pure validation for login fields — no React, easy to unit-test later.
 * Returns an i18n key suffix under `login.*` or null when valid.
 */
export type LoginFieldErrorKey =
  | 'errorBenefitRequired'
  | 'errorNationalId'
  | null;

export function validateLoginFields(input: {
  benefitNumber: string;
  nationalId: string;
}): LoginFieldErrorKey {
  if (input.benefitNumber.trim().length === 0) {
    return 'errorBenefitRequired';
  }

  const digitsOnly = input.nationalId.replace(/\D/g, '');
  if (digitsOnly.length !== 14) {
    return 'errorNationalId';
  }

  return null;
}
