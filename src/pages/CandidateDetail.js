import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, MapPinIcon, ClockIcon, StarIcon, MailIcon, PhoneIcon, DownloadIcon, PlayIcon, FileIcon } from '../components/Icons';
import './CandidateDetail.css';

const CandidateDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock candidate data
  const candidate = {
    id: 1,
    name: 'Ahmed Khan',
    email: 'ahmed.khan@email.com',
    phone: '+92 300 1234567',
    position: 'Tour Guide',
    location: 'Hunza, GB',
    experience: '3 years',
    hasVideo: true,
    score: 85,
    status: 'Screening',
    appliedDate: '2024-01-15',
    skills: ['English Speaking', 'Tour Management', 'Customer Service', 'Local Knowledge'],
    education: 'Bachelor in Tourism Management',
    languages: ['English', 'Urdu', 'Burushaski'],
  };

  return (
    <div className="candidate-detail">
      <button className="back-btn" onClick={() => navigate('/candidates')}>
        <ArrowLeftIcon size={18} /> Back to Candidates
      </button>

      <div className="detail-header">
        <div className="candidate-profile-header">
          <div className="profile-avatar-large">
            {candidate.name.charAt(0)}
          </div>
          <div className="profile-info">
            <h1>{candidate.name}</h1>
            <p className="profile-email">{candidate.email}</p>
            <div className="profile-meta">
              <span className="meta-item">
                <MapPinIcon size={16} /> {candidate.location}
              </span>
              <span className="meta-item">
                <ClockIcon size={16} /> {candidate.experience}
              </span>
              <span className="meta-item score">
                <StarIcon size={16} fill="#ffc107" color="#ffc107" /> Score: {candidate.score}
              </span>
            </div>
          </div>
        </div>
        <div className="profile-actions">
          <button className="action-btn primary">Move to Interview</button>
          <button className="action-btn secondary">Send Message</button>
        </div>
      </div>

      <div className="detail-content">
        <div className="detail-main">
          <div className="detail-section">
            <h2>Application Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Position Applied</label>
                <p>{candidate.position}</p>
              </div>
              <div className="info-item">
                <label>Status</label>
                <span className="status-badge">{candidate.status}</span>
              </div>
              <div className="info-item">
                <label>Applied Date</label>
                <p>{candidate.appliedDate}</p>
              </div>
              <div className="info-item">
                <label>Contact</label>
                <div className="contact-info">
                  <span><MailIcon size={14} /> {candidate.email}</span>
                  <span><PhoneIcon size={14} /> {candidate.phone}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2>Skills & Qualifications</h2>
            <div className="skills-container">
              {candidate.skills.map((skill, index) => (
                <span key={index} className="skill-badge">{skill}</span>
              ))}
            </div>
            <div className="qualifications">
              <h3>Education</h3>
              <p>{candidate.education}</p>
              <h3>Languages</h3>
              <div className="languages-list">
                {candidate.languages.map((lang, index) => (
                  <span key={index} className="language-tag">{lang}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="sidebar-section">
            <h3>Documents & Media</h3>
            <div className="media-items">
              {candidate.hasVideo && (
                <div className="media-item video">
                  <div className="media-icon">
                    <PlayIcon size={24} />
                  </div>
                  <div className="media-info">
                    <p>Video Introduction</p>
                    <span>MP4 • 2.5 MB</span>
                  </div>
                  <button className="media-action">
                    <DownloadIcon size={16} />
                  </button>
                </div>
              )}
              <div className="media-item">
                <div className="media-icon">
                  <FileIcon size={24} />
                </div>
                <div className="media-info">
                  <p>Resume/CV</p>
                  <span>PDF • 245 KB</span>
                </div>
                <button className="media-action">
                  <DownloadIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="sidebar-section">
            <h3>AI Insights</h3>
            <div className="ai-insights">
              <div className="insight-item">
                <span className="insight-label">Communication</span>
                <div className="insight-bar">
                  <div className="insight-fill" style={{ width: '85%' }}></div>
                </div>
                <span className="insight-value">85%</span>
              </div>
              <div className="insight-item">
                <span className="insight-label">Skills Match</span>
                <div className="insight-bar">
                  <div className="insight-fill" style={{ width: '92%' }}></div>
                </div>
                <span className="insight-value">92%</span>
              </div>
              <div className="insight-item">
                <span className="insight-label">Experience</span>
                <div className="insight-bar">
                  <div className="insight-fill" style={{ width: '78%' }}></div>
                </div>
                <span className="insight-value">78%</span>
              </div>
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Activity Timeline</h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <p>Application Submitted</p>
                  <span>2 days ago</span>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <p>Moved to Screening</p>
                  <span>1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDetail;

