import { apiClient } from '@/core/api/apiClient';

export type ClinicData = {
  facilityCode: string;
  name: string;
  nameEn?: string;
  facilityType: string;
  address: string;
  phone: string;
  workingHours: string | null;
  latitude: number | null;
  longitude: number | null;
  messageAr: string;
};

export class ApiClinicRepository {
  async getMyClinic(): Promise<ClinicData | null> {
    try {
      const response = await apiClient.get<ClinicData>(
        '/api/v1/patient-app/my-clinic'
      );
      return response.data;
    } catch (err: unknown) {
      // 404 indicates beneficiary is not registered at a clinic yet
      if (typeof err === 'object' && err !== null && 'status' in err && (err as { status: number }).status === 404) {
        return null;
      }
      throw err;
    }
  }
}
