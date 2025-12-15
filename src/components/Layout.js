import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { DashboardIcon, PipelineIcon, UsersIcon, BriefcaseIcon, UserIcon, SettingsIcon, AwardIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';
import './Layout.css';

const Layout = () => {
  const location = useLocation();
  const { isUrdu, dir, toggleLanguage, t } = useLanguage();

  const navItems = [
    { path: '/', labelEn: 'Dashboard', labelUr: 'ڈیش بورڈ', icon: DashboardIcon },
    { path: '/pipeline', labelEn: 'Pipeline', labelUr: 'پائپ لائن', icon: PipelineIcon },
    { path: '/candidates', labelEn: 'Candidates', labelUr: 'امیدوار', icon: UsersIcon },
    { path: '/jobs', labelEn: 'Jobs', labelUr: 'نوکریاں', icon: BriefcaseIcon },
    { path: '/analytics', labelEn: 'Analytics', labelUr: 'تجزیات', icon: AwardIcon },
    { path: '/admin', labelEn: 'Admin', labelUr: 'ایڈمن', icon: SettingsIcon },
  ];

  return (
    <div className="layout" dir={dir}>
      <nav className="sidebar">
        <div className="sidebar-header">
          <h2>ATS</h2>
          <p>{isUrdu ? 'درخواست دہندگان کی ٹریکنگ' : 'Applicant Tracking'}</p>
        </div>
        <ul className="nav-menu">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path)) ? 'active' : ''}
              >
                <span className="icon"><item.icon size={22} /></span>
                <span>{isUrdu ? item.labelUr : item.labelEn}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <button
            className="lang-toggle"
            onClick={toggleLanguage}
          >
            {isUrdu ? 'English' : 'اردو'}
          </button>
        </div>
      </nav>
      <main className="main-content">
        <header className="top-header">
          <h1>{t('dashboardTitle', 'Recruitment Management')}</h1>
          <div className="header-actions">
            <Link to="/portal" className="portal-link">{t('candidatePortal', 'Candidate Portal')}</Link>
            <div className="user-profile"><UserIcon size={18} /> {t('hrManager', 'HR Manager')}</div>
          </div>
        </header>
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
