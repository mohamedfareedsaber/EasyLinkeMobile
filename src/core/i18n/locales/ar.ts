/**
 * Arabic copy dictionary — keys map 1:1 to UI jobs, not free-form English.
 * English locale can mirror the same keys later without renaming.
 */
export const ar = {
  foundation: {
    title: 'تأميني',
    subtitle: 'أساس المشروع جاهز (Demo)',
    body: 'الشريحة دي Foundation فقط: Router + Theme + RTL + Mock. شاشات المنتج هتيجي شريحة شريحة.',
    demoBadge: 'وضع تجريبي',
  },
  tabs: {
    home: 'الرئيسية',
    unit: 'وحدتي',
    requests: 'طلباتي',
    dues: 'المستحقات',
    account: 'حسابي',
  },
  splash: {
    productName: 'تأميني',
    tagline: 'رعايتك الصحية... أقرب إليك',
    footer: 'تجربة رقمية للتأمين الصحي الشامل',
  },
  login: {
    gatewayBadge: 'بوابتك الرقمية للتأمين الصحي الشامل',
    heroTitle: 'كل رعايتك الصحية في مكان واحد',
    heroBody:
      'تابع خدماتك وتغطيتك وطلباتك الطبية بسهولة وأمان من تطبيق تأميني.',
    featureServices: 'خدماتك الطبية',
    featureFamily: 'أسرتك وتغطيتك',
    featureRequests: 'طلباتك لحظة بلحظة',
    welcome: 'أهلاً بك',
    welcomeSubtitle: 'سجّل الدخول للوصول إلى ملفك الصحي',
    benefitNumberLabel: 'رقم الانتفاع',
    benefitNumberPlaceholder: 'UHIA-PS-20485931',
    nationalIdLabel: 'الرقم القومي',
    nationalIdPlaceholder: 'أدخل الرقم القومي (14 رقم)',
    mobileLabel: 'رقم الهاتف المحمول',
    mobilePlaceholder: '01000000000 (المسجل لدى المنشأة)',
    requestOtp: 'إرسال رمز التحقق (OTP)',
    otpLabel: 'رمز التحقق',
    otpPlaceholder: 'أدخل الرمز المرسل لهاتفك',
    verifyAndLogin: 'تأكيد وتسجيل الدخول',
    resendOtp: 'إعادة إرسال الرمز',
    resendIn: 'إعادة الإرسال بعد {{count}} ثانية',
    editPhone: 'تعديل البيانات',
    sentTo: 'تم إرسال الرمز إلى {{mobile}}',
    devOtpBadge: 'رمز الاختبار التجريبي:',
    submit: 'الدخول إلى حسابي',
    demoAccount: 'استخدام الحساب التجريبي السريع',
    errorBenefitRequired: 'أدخل رقم الانتفاع',
    errorNationalId: 'الرقم القومي يجب أن يكون 14 رقمًا',
    errorInvalidCredentials: 'بيانات الدخول غير صحيحة',
  },
  appShell: {
    loggedInTitle: 'تم تسجيل الدخول',
    loggedInBody: 'الشريحة الجاية: التابات وشاشات المنتج.',
    logout: 'تسجيل الخروج',
    placeholderComingSoon: 'الشاشة دي هتيجي في شريحة لاحقة',
  },
  home: {
    greeting: 'صباح الخير، {{name}}',
    headline: 'صحتك بين إيديك',
    digitalCardLabel: 'بطاقة تأمين صحي رقمية',
    coverageActive: 'التغطية فعالة',
    insuranceNumber: 'رقم التأمين',
    nationalId: 'الرقم القومي',
    familyFile: 'الملف العائلي',
    governorate: 'المحافظة',
    activeRequests: 'الطلبات النشطة',
    activeRequestsHint: 'آخر تحديثات خدماتك الطبية',
    viewAll: 'عرض الكل',
    provider: 'مقدم الخدمة',
    contribution: 'مساهمة المنتفع',
    stepsProgress: '{{done}} من {{total}} خطوات',
    summaryTitle: 'ملخص حسابك',
    summarySubtitle: 'أهم البيانات في نظرة واحدة',
    familyMembers: 'أفراد الأسرة',
    familyMembersHint: 'مسجلون بالتغطية',
    summaryActiveRequests: 'طلبات نشطة',
    summaryActiveRequestsHint: 'قيد المتابعة',
    coverageStatus: 'حالة التغطية',
    coverageStatusHint: 'الخدمات متاحة',
    coverageActiveShort: 'فعّالة',
    dueContribution: 'المساهمة المستحقة',
    dueContributionHint: 'آخر تحديث اليوم',
    nextAppointment: 'موعدك القادم',
    nextAppointmentHint: 'لا تفوّت زيارتك القادمة',
    viewUnit: 'عرض وحدتي',
    syncTitle: 'البيانات متاحة وآمنة',
  },
} as const;

/** Same key tree as `ar`, but string values so `en` can diverge in wording. */
export type TranslationDictionary = {
  foundation: {
    title: string;
    subtitle: string;
    body: string;
    demoBadge: string;
  };
  tabs: {
    home: string;
    unit: string;
    requests: string;
    dues: string;
    account: string;
  };
  splash: {
    productName: string;
    tagline: string;
    footer: string;
  };
  login: {
    gatewayBadge: string;
    heroTitle: string;
    heroBody: string;
    featureServices: string;
    featureFamily: string;
    featureRequests: string;
    welcome: string;
    welcomeSubtitle: string;
    benefitNumberLabel: string;
    benefitNumberPlaceholder: string;
    nationalIdLabel: string;
    nationalIdPlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    requestOtp: string;
    otpLabel: string;
    otpPlaceholder: string;
    verifyAndLogin: string;
    resendOtp: string;
    resendIn: string;
    editPhone: string;
    sentTo: string;
    devOtpBadge: string;
    submit: string;
    demoAccount: string;
    errorBenefitRequired: string;
    errorNationalId: string;
    errorInvalidCredentials: string;
  };
  appShell: {
    loggedInTitle: string;
    loggedInBody: string;
    logout: string;
    placeholderComingSoon: string;
  };
  home: {
    greeting: string;
    headline: string;
    digitalCardLabel: string;
    coverageActive: string;
    insuranceNumber: string;
    nationalId: string;
    familyFile: string;
    governorate: string;
    activeRequests: string;
    activeRequestsHint: string;
    viewAll: string;
    provider: string;
    contribution: string;
    stepsProgress: string;
    summaryTitle: string;
    summarySubtitle: string;
    familyMembers: string;
    familyMembersHint: string;
    summaryActiveRequests: string;
    summaryActiveRequestsHint: string;
    coverageStatus: string;
    coverageStatusHint: string;
    coverageActiveShort: string;
    dueContribution: string;
    dueContributionHint: string;
    nextAppointment: string;
    nextAppointmentHint: string;
    viewUnit: string;
    syncTitle: string;
  };
};
