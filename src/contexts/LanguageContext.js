import React, { createContext, useContext, useMemo, useState } from 'react';

const translations = {
  dashboardTitle: 'بھرتی کا انتظام',
  dashboardOverview: 'ڈیش بورڈ کا خلاصہ',
  dashboardOverviewSub: 'اپنی بھرتی کے میٹرکس اور سرگرمیاں دیکھیں',
  welcome: 'خوش آمدید، حانی',
  welcomeSub: 'یہ ہے آج آپ کی بھرتی میں کیا ہو رہا ہے',
  totalCandidates: 'کل امیدوار',
  activeJobs: 'فعال نوکریاں',
  interviewsScheduled: 'طے شدہ انٹرویوز',
  hiredThisMonth: 'اس ماہ بھرتی',
  pipelineOverview: 'پائپ لائن کا جائزہ',
  recentActivity: 'حالیہ سرگرمی',
  hiringSources: 'ہائرنگ ذرائع',
  applied: 'درخواست دی',
  screening: 'اسکریننگ',
  interview: 'انٹرویو',
  hired: 'بھرتی شدہ',
  timeRange: 'مدت',
  export: 'ایکسپورٹ',
  filter: 'فلٹر',
  candidates: 'امیدوار',
  jobs: 'نوکریاں',
  analytics: 'تجزیات',
  admin: 'ایڈمن',
  pipeline: 'پائپ لائن',
  candidatePortal: 'امیدوار پورٹل',
  hrManager: 'ایچ آر مینیجر',
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [isUrdu, setIsUrdu] = useState(false);
  const dir = isUrdu ? 'rtl' : 'ltr';

  const t = (key, fallback) => {
    if (!isUrdu) return fallback || key;
    return translations[key] || fallback || key;
  };

  const value = useMemo(() => ({
    isUrdu,
    dir,
    t,
    toggleLanguage: () => setIsUrdu((prev) => !prev),
  }), [isUrdu]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

