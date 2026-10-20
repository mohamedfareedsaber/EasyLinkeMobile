import type { BeneficiaryProfile } from '@/domain/repositories/BeneficiaryRepository';

/**
 * Static demo beneficiary matching the design screenshots (Ahmed / Port Said).
 * Replaced by API mapping when backend is ready — do not import this from screens.
 */
export const mockBeneficiary: BeneficiaryProfile = {
  fullName: 'أحمد محمد حسن',
  benefitNumber: 'UHIA-PS-20485931',
  nationalId: '29801011234567',
  familyFileId: 'PS-FM-005128',
  governorate: 'بورسعيد',
  coverageStatus: 'active',
};
