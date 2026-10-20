import { useState } from 'react';
import { useRouter } from 'expo-router';

import { mockRepositories } from '@/data/mock';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import { validateLoginFields } from '@/features/auth/domain/loginValidation';

/**
 * ViewModel for the login screen: form state + actions.
 * Screen stays declarative; this owns side effects and navigation after success.
 */
export function useLogin() {
  const router = useRouter();
  const setSession = useAuthSessionStore((state) => state.setSession);

  const [benefitNumber, setBenefitNumber] = useState('UHIA-PS-20485931');
  const [nationalId, setNationalId] = useState('29801011234567');
  const [fieldErrorKey, setFieldErrorKey] = useState<
    'errorBenefitRequired' | 'errorNationalId' | 'errorInvalidCredentials' | null
  >(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isBenefitLooksValid =
    benefitNumber.trim().length > 0 &&
    benefitNumber.trim().toUpperCase().startsWith('UHIA');

  async function submitCredentials() {
    const validationError = validateLoginFields({ benefitNumber, nationalId });
    if (validationError) {
      setFieldErrorKey(validationError);
      return;
    }

    setIsSubmitting(true);
    setFieldErrorKey(null);

    try {
      const session = await mockRepositories.auth.loginWithCredentials({
        benefitNumber,
        nationalId,
      });
      setSession(session);
      router.replace('/(app)/home');
    } catch {
      setFieldErrorKey('errorInvalidCredentials');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function submitDemoAccount() {
    setIsSubmitting(true);
    setFieldErrorKey(null);

    try {
      const session = await mockRepositories.auth.loginWithDemoAccount();
      setSession(session);
      router.replace('/(app)/home');
    } catch {
      setFieldErrorKey('errorInvalidCredentials');
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    benefitNumber,
    setBenefitNumber,
    nationalId,
    setNationalId,
    fieldErrorKey,
    isSubmitting,
    isBenefitLooksValid,
    submitCredentials,
    submitDemoAccount,
  };
}
