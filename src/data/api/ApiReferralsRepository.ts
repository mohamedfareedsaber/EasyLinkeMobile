import { apiClient } from '@/core/api/apiClient';

export type PatientReferral = {
  id: string;
  referralNumber: string;
  authorizationReference: string;
  type: string;
  typeAr: string;
  specialty: string;
  status: string;
  statusAr: string;
  referringFacility: {
    code: string;
    name: string;
  };
  acceptedAt: string | null;
  approvedAt: string | null;
  expiresAt: string;
  daysRemaining: number;
  isExpired: boolean;
  messageAr: string;
  createdAt: string;
};

export type PaginatedReferrals = {
  items: PatientReferral[];
  page: number;
  pageSize: number;
  totalCount: number;
};

export class ApiReferralsRepository {
  async getReferrals(
    page: number = 1,
    pageSize: number = 20
  ): Promise<PaginatedReferrals> {
    const response = await apiClient.get<PaginatedReferrals>(
      '/api/v1/patient-app/referrals',
      {
        params: { page, pageSize },
      }
    );
    return response.data;
  }
}
