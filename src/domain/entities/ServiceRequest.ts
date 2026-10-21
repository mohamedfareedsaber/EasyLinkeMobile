/**
 * Medical service request / referral as shown on Home and Request list cards.
 * Field names mirror product language so UI mapping stays thin.
 */
export type RequestStatus =
  | 'approved'
  | 'in_progress'
  | 'awaiting_approval'
  | 'completed';

export type ServiceRequest = {
  id: string;
  title: string;
  category: string;
  status: RequestStatus;
  stepsDone: number;
  stepsTotal: number;
  providerName: string;
  /** Beneficiary co-pay in EGP */
  beneficiaryContributionEgp: number;
  expiryDate?: string;
  issuedUnitName?: string;
  stepDescription?: string;
  statusBadgeLabel?: string;
};
