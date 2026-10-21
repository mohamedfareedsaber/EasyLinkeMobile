import * as Device from 'expo-device';
import { Platform } from 'react-native';

import { apiClient } from '@/core/api/apiClient';
import { tokenStorage } from '@/core/auth/tokenStorage';
import type {
  AuthRepository,
  AuthSession,
  RequestOtpParams,
  RequestOtpResult,
  VerifyOtpParams,
} from '@/domain/repositories/AuthRepository';
import type { BeneficiaryProfile } from '@/domain/repositories/BeneficiaryRepository';
import { mockBeneficiary } from '@/data/mock/mockBeneficiary';

type PatientData = {
  nationalIdMasked?: string;
  fullName?: string;
  mobileMasked?: string;
  coverageStatus?: string;
  coverageStatusAr?: string;
  lastLoginAt?: string;
};

type VerifyOtpResponseData = {
  accessToken: string;
  refreshToken: string;
  patient?: PatientData;
};

type MeResponseData = {
  fullName?: string;
  name?: string;
  benefitNumber?: string;
  nationalId?: string;
  nationalIdMasked?: string;
  familyFileId?: string;
  governorate?: string;
  coverageStatus?: 'active' | 'inactive' | string;
};

export class ApiAuthRepository implements AuthRepository {
  async requestOtp(params: RequestOtpParams): Promise<RequestOtpResult> {
    const response = await apiClient.post<{ devOtp?: string }>(
      '/api/v1/patient-app/auth/request-otp',
      {
        nationalId: params.nationalId.trim(),
        mobile: params.mobile.trim(),
      },
      { skipAuth: true }
    );

    return {
      message: response.message || 'تم إرسال رمز التحقق بنجاح',
      devOtp: response.data?.devOtp,
    };
  }

  async verifyOtp(params: VerifyOtpParams): Promise<AuthSession> {
    const deviceName =
      params.deviceName ||
      Device.modelName ||
      Device.deviceName ||
      `${Platform.OS} Device`;

    const response = await apiClient.post<VerifyOtpResponseData>(
      '/api/v1/patient-app/auth/verify-otp',
      {
        nationalId: params.nationalId.trim(),
        otp: params.otp.trim(),
        deviceName,
      },
      { skipAuth: true }
    );

    const { accessToken, refreshToken, patient } = response.data;

    // Securely save tokens immediately
    await tokenStorage.saveTokens(accessToken, refreshToken);

    const beneficiary: BeneficiaryProfile = patient
      ? {
          fullName: patient.fullName || 'المستفيد',
          benefitNumber: 'UHIA-PATIENT',
          nationalId: params.nationalId,
          familyFileId: 'FILE-001',
          governorate: 'بورسعيد',
          coverageStatus:
            patient.coverageStatus?.toLowerCase() === 'active'
              ? 'active'
              : 'inactive',
        }
      : await this.getCurrentBeneficiary(params.nationalId);

    return {
      accessToken,
      refreshToken,
      beneficiary,
    };
  }

  async logout(): Promise<void> {
    try {
      const refreshToken = await tokenStorage.getRefreshToken();
      if (refreshToken) {
        await apiClient.post(
          '/api/v1/patient-app/auth/logout',
          { refreshToken },
          { skipAuth: true }
        );
      }
    } catch {
      // Ignore network errors on logout
    } finally {
      await tokenStorage.clearTokens();
    }
  }

  async getCurrentBeneficiary(fallbackNationalId?: string): Promise<BeneficiaryProfile> {
    try {
      const response = await apiClient.get<MeResponseData>(
        '/api/v1/patient-app/me'
      );
      const data = response.data;

      return {
        fullName: data.fullName || data.name || 'المستفيد',
        benefitNumber: data.benefitNumber || 'UHIA-PATIENT',
        nationalId: data.nationalId || fallbackNationalId || '',
        familyFileId: data.familyFileId || 'FILE-001',
        governorate: data.governorate || 'بورسعيد',
        coverageStatus:
          data.coverageStatus === 'inactive' ? 'inactive' : 'active',
      };
    } catch {
      // Fallback profile if me endpoint is unavailable
      return {
        ...mockBeneficiary,
        nationalId: fallbackNationalId || mockBeneficiary.nationalId,
      };
    }
  }

  async loginWithDemoAccount(): Promise<AuthSession> {
    return {
      accessToken: 'demo-session-token',
      beneficiary: mockBeneficiary,
    };
  }
}
