import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';

import { repositories } from '@/data';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import {
  validateNationalId,
  validateMobile,
  validateOtp,
} from '@/features/auth/domain/loginValidation';
import { ApiError } from '@/core/api/apiClient';

export type LoginStep = 'input' | 'otp';

/**
 * ViewModel for OTP-based Patient Authentication:
 * Step 1: National ID + Mobile -> Request OTP
 * Step 2: Enter OTP -> Verify & Acquire JWT Session Tokens
 */
export function useLogin() {
  const router = useRouter();
  const setSession = useAuthSessionStore((state) => state.setSession);

  const [step, setStep] = useState<LoginStep>('input');
  const [nationalId, setNationalId] = useState('29801150102345');
  const [mobile, setMobile] = useState('01000000000');
  const [otp, setOtp] = useState('');
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [maskedMobile, setMaskedMobile] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (countdown > 0) {
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [countdown]);

  async function submitRequestOtp() {
    const idErr = validateNationalId(nationalId);
    if (idErr) {
      setErrorMessage(idErr);
      return;
    }

    const mobileErr = validateMobile(mobile);
    if (mobileErr) {
      setErrorMessage(mobileErr);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await repositories.auth.requestOtp({
        nationalId: nationalId.trim(),
        mobile: mobile.trim(),
      });

      // devOtp is taken from the response or provided for demo testing
      const otpCode = result.devOtp || '123456';
      setDevOtp(otpCode);
      setOtp(otpCode); // Pre-filled for demo convenience

      setMaskedMobile(result.maskedMobile || null);
      setInfoMessage(result.message || null);

      setStep('otp');
      setCountdown(result.resendAfterSeconds ?? 60);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMessage(err.message);
      } else if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage('تعذر الاتصال بالخادم، يرجى المحاولة لاحقًا');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  async function submitVerifyOtp() {
    const otpErr = validateOtp(otp);
    if (otpErr) {
      setErrorMessage(otpErr);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const session = await repositories.auth.verifyOtp({
        nationalId: nationalId.trim(),
        otp: otp.trim(),
      });

      setSession({
        sessionToken: session.accessToken,
        beneficiary: session.beneficiary,
      });

      router.replace('/(app)/home');
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMessage(err.message);
      } else if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage('رمز التحقق غير صحيح أو انتهت صلاحيته');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  async function resendOtp() {
    if (countdown > 0 || isSubmitting) return;
    await submitRequestOtp();
  }

  function backToInput() {
    setStep('input');
    setOtp('');
    setDevOtp(null);
    setInfoMessage(null);
    setErrorMessage(null);
  }

  async function submitDemoAccount() {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const session = await repositories.auth.loginWithDemoAccount();
      setSession({
        sessionToken: session.accessToken,
        beneficiary: session.beneficiary,
      });
      router.replace('/(app)/home');
    } catch {
      setErrorMessage('تعذر تسجيل الدخول بالحساب التجريبي');
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    step,
    nationalId,
    setNationalId,
    mobile,
    setMobile,
    otp,
    setOtp,
    devOtp,
    maskedMobile,
    infoMessage,
    errorMessage,
    isSubmitting,
    countdown,
    submitRequestOtp,
    submitVerifyOtp,
    resendOtp,
    backToInput,
    submitDemoAccount,
  };
}
