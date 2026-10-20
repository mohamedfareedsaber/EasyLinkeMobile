/**
 * Port (interface) for beneficiary profile access.
 * Presentation/Domain depend on this — never on HTTP or mock details.
 * Demo implements it in `data/mock`; API will implement the same contract later.
 */
export type BeneficiaryProfile = {
  /** Display name on digital card / account */
  fullName: string;
  /** UHIA-style benefit number, e.g. UHIA-PS-20485931 */
  benefitNumber: string;
  /** Egyptian national ID (14 digits) */
  nationalId: string;
  /** Family file id, e.g. PS-FM-005128 */
  familyFileId: string;
  /** Governorate label shown on card */
  governorate: string;
  /** Coverage active/inactive for badges */
  coverageStatus: 'active' | 'inactive';
};

export interface BeneficiaryRepository {
  getCurrentBeneficiary(): Promise<BeneficiaryProfile>;
}
