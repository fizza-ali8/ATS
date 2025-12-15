import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersIcon, BriefcaseIcon, CalendarIcon, CheckIcon, FileIcon, SearchIcon, PhoneIcon, AwardIcon, ArrowRightIcon, InboxIcon, HandIcon } from '../components/Icons';
import { useLanguage } from '../contexts/LanguageContext';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { isUrdu, t, dir } = useLanguage();

  const stats = [
    { label: t('totalCandidates', 'Total Candidates'), value: '1,247', change: '+12%', icon: UsersIcon, color: '#2A1F15' },
    { label: t('activeJobs', 'Active Jobs'), value: '23', change: '+3', icon: BriefcaseIcon, color: '#3D2F1F' },
    { label: t('interviewsScheduled', 'Interviews Scheduled'), value: '45', change: '+8', icon: CalendarIcon, color: '#4A3A2A' },
    { label: t('hiredThisMonth', 'Hired This Month'), value: '18', change: '+5', icon: CheckIcon, color: '#4A3A2A' },
  ];

  const recentActivity = isUrdu
    ? [
        { candidate: 'احمد خان', action: 'انٹرویو میں منتقل', time: '2 گھنٹے پہلے', job: 'ٹور گائیڈ', icon: ArrowRightIcon },
        { candidate: 'سارہ علی', action: 'درخواست موصول', time: '4 گھنٹے پہلے', job: 'فیلڈ کوآرڈینیٹر', icon: InboxIcon },
        { candidate: 'حسن ملک', action: 'بھرتی ہو گیا', time: '1 دن پہلے', job: 'ڈرائیور', icon: CheckIcon },
        { candidate: 'فاطمہ شیخ', action: 'انٹرویو شیڈول', time: '2 دن پہلے', job: 'ایچ آر مینیجر', icon: CalendarIcon },
      ]
    : [
        { candidate: 'Ahmed Khan', action: 'Moved to Interview', time: '2 hours ago', job: 'Tour Guide', icon: ArrowRightIcon },
        { candidate: 'Sara Ali', action: 'Application Received', time: '4 hours ago', job: 'Field Coordinator', icon: InboxIcon },
        { candidate: 'Hassan Malik', action: 'Hired', time: '1 day ago', job: 'Driver', icon: CheckIcon },
        { candidate: 'Fatima Sheikh', action: 'Interview Scheduled', time: '2 days ago', job: 'HR Manager', icon: CalendarIcon },
      ];

  return (
    <div className="dashboard" dir={dir}>
      <div className="welcome-banner">
        <div className="welcome-content">
          <div className="welcome-icon"><HandIcon size={36} color="white" /></div>
          <div>
            <h1 className="welcome-title">{isUrdu ? t('welcome', 'Welcome back, Hani') : 'Welcome back, Hani'}</h1>
            <p className="welcome-subtitle">{isUrdu ? t('welcomeSub', 'Here\'s what\'s happening with your recruitment today') : 'Here\'s what\'s happening with your recruitment today'}</p>
          </div>
        </div>
      </div>
      
      <div className="dashboard-header">
        <h2>{t('dashboardOverview', 'Dashboard Overview')}</h2>
        <p>{t('dashboardOverviewSub', 'Track your recruitment metrics and activities')}</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              <stat.icon size={36} color="white" />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-change positive">{stat.change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card pipeline-card-clickable" onClick={() => navigate('/pipeline')}>
          <h3>{t('pipelineOverview', 'Pipeline Overview')}</h3>
          <div className="pipeline-mini">
            <div className="pipeline-stage">
              <div className="stage-icon"><FileIcon size={32} color="currentColor" /></div>
              <div className="stage-count">342</div>
              <div className="stage-label">{t('applied', 'Applied')}</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="pipeline-arrow">→</div>
            <div className="pipeline-stage">
              <div className="stage-icon"><SearchIcon size={32} color="currentColor" /></div>
              <div className="stage-count">128</div>
              <div className="stage-label">{t('screening', 'Screening')}</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '37%' }}></div>
              </div>
            </div>
            <div className="pipeline-arrow">→</div>
            <div className="pipeline-stage">
              <div className="stage-icon"><PhoneIcon size={32} color="currentColor" /></div>
              <div className="stage-count">45</div>
              <div className="stage-label">{t('interview', 'Interview')}</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '13%' }}></div>
              </div>
            </div>
            <div className="pipeline-arrow">→</div>
            <div className="pipeline-stage">
              <div className="stage-icon"><AwardIcon size={32} color="currentColor" /></div>
              <div className="stage-count">18</div>
              <div className="stage-label">{t('hired', 'Hired')}</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>{t('recentActivity', 'Recent Activity')}</h3>
          <div className="activity-list">
            {recentActivity.map((activity, index) => {
              const IconComponent = activity.icon;
              return (
              <div key={index} className="activity-item">
                  <div className="activity-icon"><IconComponent size={20} color="currentColor" /></div>
                <div className="activity-content">
                  <div className="activity-main">
                    <strong>{activity.candidate}</strong> {activity.action}
                  </div>
                  <div className="activity-meta">
                      {activity.job} • <span className="activity-time">{activity.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="dashboard-card full-width">
        <h3>{t('hiringSources', 'Hiring Sources')}</h3>
        <div className="sources-chart">
          <div className="source-item">
            <div className="source-label">LinkedIn</div>
            <div className="source-bar">
              <div className="source-fill" style={{ width: '45%', backgroundColor: '#E8E3D5' }}></div>
            </div>
            <div className="source-value">45%</div>
          </div>
          <div className="source-item">
            <div className="source-label">WhatsApp</div>
            <div className="source-bar">
              <div className="source-fill" style={{ width: '30%', backgroundColor: '#D4CDB8' }}></div>
            </div>
            <div className="source-value">30%</div>
          </div>
          <div className="source-item">
            <div className="source-label">Walk-ins</div>
            <div className="source-bar">
              <div className="source-fill" style={{ width: '15%', backgroundColor: '#E8E3D5' }}></div>
            </div>
            <div className="source-value">15%</div>
          </div>
          <div className="source-item">
            <div className="source-label">Facebook</div>
            <div className="source-bar">
              <div className="source-fill" style={{ width: '10%', backgroundColor: '#999' }}></div>
            </div>
            <div className="source-value">10%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
