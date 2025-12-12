import React from 'react';
import { UsersIcon, BriefcaseIcon, CalendarIcon, CheckIcon, FileIcon, SearchIcon, PhoneIcon, AwardIcon, ArrowRightIcon, InboxIcon, HandIcon } from '../components/Icons';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { label: 'Total Candidates', value: '1,247', change: '+12%', icon: UsersIcon, color: 'var(--primary-dark)' },
    { label: 'Active Jobs', value: '23', change: '+3', icon: BriefcaseIcon, color: 'var(--primary-teal)' },
    { label: 'Interviews Scheduled', value: '45', change: '+8', icon: CalendarIcon, color: 'var(--primary-sage)' },
    { label: 'Hired This Month', value: '18', change: '+5', icon: CheckIcon, color: 'var(--primary-sage)' },
  ];

  const recentActivity = [
    { candidate: 'Ahmed Khan', action: 'Moved to Interview', time: '2 hours ago', job: 'Tour Guide', icon: ArrowRightIcon },
    { candidate: 'Sara Ali', action: 'Application Received', time: '4 hours ago', job: 'Field Coordinator', icon: InboxIcon },
    { candidate: 'Hassan Malik', action: 'Hired', time: '1 day ago', job: 'Driver', icon: CheckIcon },
    { candidate: 'Fatima Sheikh', action: 'Scheduled Interview', time: '2 days ago', job: 'HR Manager', icon: CalendarIcon },
  ];

  return (
    <div className="dashboard">
      <div className="welcome-banner">
        <div className="welcome-content">
          <div className="welcome-icon"><HandIcon size={36} color="white" /></div>
          <div>
            <h1 className="welcome-title">Welcome back, Hani</h1>
            <p className="welcome-subtitle">Here's what's happening with your recruitment today</p>
          </div>
        </div>
      </div>
      
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <p>Track your recruitment metrics and activities</p>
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
        <div className="dashboard-card">
          <h3>Pipeline Overview</h3>
          <div className="pipeline-mini">
            <div className="pipeline-stage">
              <div className="stage-icon"><FileIcon size={32} color="currentColor" /></div>
              <div className="stage-count">342</div>
              <div className="stage-label">Applied</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="pipeline-arrow">→</div>
            <div className="pipeline-stage">
              <div className="stage-icon"><SearchIcon size={32} color="currentColor" /></div>
              <div className="stage-count">128</div>
              <div className="stage-label">Screening</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '37%' }}></div>
              </div>
            </div>
            <div className="pipeline-arrow">→</div>
            <div className="pipeline-stage">
              <div className="stage-icon"><PhoneIcon size={32} color="currentColor" /></div>
              <div className="stage-count">45</div>
              <div className="stage-label">Interview</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '13%' }}></div>
              </div>
            </div>
            <div className="pipeline-arrow">→</div>
            <div className="pipeline-stage">
              <div className="stage-icon"><AwardIcon size={32} color="currentColor" /></div>
              <div className="stage-count">18</div>
              <div className="stage-label">Hired</div>
              <div className="stage-progress">
                <div className="stage-progress-bar" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Recent Activity</h3>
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
        <h3>Hiring Sources</h3>
        <div className="sources-chart">
          <div className="source-item">
            <div className="source-label">LinkedIn</div>
            <div className="source-bar">
              <div className="source-fill" style={{ width: '45%', backgroundColor: 'var(--primary-dark)' }}></div>
            </div>
            <div className="source-value">45%</div>
          </div>
          <div className="source-item">
            <div className="source-label">WhatsApp</div>
            <div className="source-bar">
              <div className="source-fill" style={{ width: '30%', backgroundColor: 'var(--primary-teal)' }}></div>
            </div>
            <div className="source-value">30%</div>
          </div>
          <div className="source-item">
            <div className="source-label">Walk-ins</div>
            <div className="source-bar">
              <div className="source-fill" style={{ width: '15%', backgroundColor: 'var(--primary-dark)' }}></div>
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
