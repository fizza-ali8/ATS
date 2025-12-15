import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  dashboardTitle: 'ڈیش بورڈ',
  pipeline: 'پائپ لائن',
  candidates: 'امیدوار',
  jobs: 'نوکریاں',
  analytics: 'تجزیات',
  admin: 'ایڈمن',
  portal: 'امیدوار پورٹل',
  recruitmentManagement: 'بھرتی کا انتظام',
  filter: 'فلٹر',
  export: 'ایکسپورٹ',
  addCandidate: 'امیدوار شامل کریں',
  addJob: 'نوکری شامل کریں',
  view: 'دیکھیں',
  edit: 'ترمیم',
  delete: 'حذف',
  applyNow: 'اب درخواست دیں',
  login: 'لاگ ان',
  logout: 'لاگ آؤٹ',
  trackApplications: 'درخواستوں کی نگرانی',
  submitApplication: 'درخواست جمع کریں',
  close: 'بند کریں',
  save: 'محفوظ کریں',
  scheduleInterview: 'انٹرویو شیڈول کریں',
  addNote: 'نوٹ شامل کریں',
};

export const LanguageProvider = ({ children }) => {
  const [isUrdu, setIsUrdu] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('dir', isUrdu ? 'rtl' : 'ltr');
    document.documentElement.lang = isUrdu ? 'ur' : 'en';
  }, [isUrdu]);

  const toggleLanguage = () => setIsUrdu((prev) => !prev);

  const t = useMemo(
    () => (key, fallback) => (isUrdu && translations[key] ? translations[key] : fallback || key),
    [isUrdu]
  );

  const value = useMemo(() => ({ isUrdu, toggleLanguage, t }), [isUrdu, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);

