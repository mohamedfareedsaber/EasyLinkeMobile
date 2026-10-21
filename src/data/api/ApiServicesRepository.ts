import { apiClient } from '@/core/api/apiClient';

export type PaymentStatus = 'free' | 'pay' | 'pending' | 'unknown' | 'none';

export type ServicePayment = {
  status: PaymentStatus;
  amount: number | null;
  currency?: string;
  messageAr: string;
};

export type ServiceSubItem = {
  code: string;
  name: string;
  quantity: number;
  approvedQuantity: number | null;
  status: string | null;
};

export type PatientService = {
  id: string;
  kind: 'order' | 'authorization' | string;
  number: string;
  referenceNumber: string;
  category: string;
  categoryAr: string;
  facility: {
    code: string;
    name: string;
  };
  status: string;
  statusAr: string;
  items: ServiceSubItem[];
  payment: ServicePayment;
  validUntil: string | null;
  createdAt: string;
  updatedAt: string | null;
};

export type PaginatedServices = {
  items: PatientService[];
  page: number;
  pageSize: number;
  totalCount: number;
};

export class ApiServicesRepository {
  async getServices(
    page: number = 1,
    pageSize: number = 20
  ): Promise<PaginatedServices> {
    const response = await apiClient.get<PaginatedServices>(
      '/api/v1/patient-app/services',
      {
        params: { page, pageSize },
      }
    );
    return response.data;
  }
}
