import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MailIcon, PhoneIcon, MapPinIcon, FileIcon } from '../components/Icons';
import './CandidateProfile.css';

const CandidateProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const candidate = {
    id: 1,
    name: 'Ahmed Khan',
    email: 'ahmed.khan@email.com',
    phone: '+92 300 1234567',
    position: 'Tour Guide',
    location: 'Islamabad',
    experienceYears: '3 years',
    status: 'Screening',
    score: 85,
    video: true,
    appliedDate: '2024-01-15',
    resume: 'CV_Ahmed_Khan.pdf',
    skills: ['English Speaking', 'Tour Management', 'Customer Service', 'Local Knowledge'],
    education: [
      { degree: 'Bachelor of Tourism', institution: 'University of Islamabad', year: '2020' }
    ],
    experience: [
      { role: 'Tour Guide', company: 'Adventure Tours', duration: '2021-2024', description: 'Led groups of 10-20 tourists' }
    ],
    notes: [
      { author: 'HR Manager', date: '2024-01-16', text: 'Strong communication skills, good video introduction.' },
      { author: 'Recruiter', date: '2024-01-17', text: 'Scheduled for interview on Jan 20th.' }
    ]
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <Link to="/candidates" className="back-link">← Back to Candidates</Link>
        <div className="profile-actions">
          <button className="btn-secondary">Add Note</button>
          <button className="btn-primary">Schedule Interview</button>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-sidebar">
          <div className="profile-card">
            <div className="profile-avatar-large">
              {candidate.name.charAt(0)}
            </div>
            <h2>{candidate.name}</h2>
            <p className="profile-position">{candidate.position}</p>
            
            <div className="profile-stats">
              <div className="stat-item">
                <div className="stat-label">Match Score</div>
                <div className="stat-value-large">{candidate.score}%</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Status</div>
                <div className="status-badge-large" style={{ backgroundColor: '#ffc107' }}>
                  {candidate.status}
                </div>
              </div>
            </div>

            <div className="profile-contact">
              <div className="contact-item">
                <span className="contact-icon"><MailIcon size={18} /></span>
                <span>{candidate.email}</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><PhoneIcon size={18} /></span>
                <span>{candidate.phone}</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><MapPinIcon size={18} /></span>
                <span>{candidate.location}</span>
              </div>
            </div>

            {candidate.video && (
              <div className="video-section">
                <h4>Video Introduction</h4>
                <div className="video-player">
                  <div className="video-placeholder">
                    <span className="play-icon">▶</span>
                    <p>Play Video</p>
                  </div>
                </div>
              </div>
            )}

            <div className="resume-section">
              <h4>Resume</h4>
              <a href="#" className="resume-link">
                <FileIcon size={18} /> {candidate.resume}
              </a>
            </div>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-tabs">
            <button 
              className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`tab-btn ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              Experience
            </button>
            <button 
              className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              Education
            </button>
            <button 
              className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
              onClick={() => setActiveTab('notes')}
            >
              Notes
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'overview' && (
              <>
                <div className="section">
                  <h3>Skills</h3>
                  <div className="skills-list">
                    {candidate.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="section">
                  <h3>Application Timeline</h3>
                  <div className="timeline">
                    <div className="timeline-item">
                      <div className="timeline-dot"></div>
                      <div className="timeline-content">
                        <div className="timeline-title">Application Received</div>
                        <div className="timeline-date">{candidate.appliedDate}</div>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <div className="timeline-dot active"></div>
                      <div className="timeline-content">
                        <div className="timeline-title">Moved to Screening</div>
                        <div className="timeline-date">2024-01-16</div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'experience' && (
              <div className="section">
                <h3>Experience</h3>
                {candidate.experience.map((exp, index) => (
                  <div key={index} className="experience-item">
                    <div className="exp-header">
                      <div>
                        <div className="exp-role">{exp.role}</div>
                        <div className="exp-company">{exp.company}</div>
                      </div>
                      <div className="exp-duration">{exp.duration}</div>
                    </div>
                    <p className="exp-description">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'education' && (
              <div className="section">
                <h3>Education</h3>
                {candidate.education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <div className="edu-degree">{edu.degree}</div>
                    <div className="edu-institution">{edu.institution}</div>
                    <div className="edu-year">{edu.year}</div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="section">
                <h3>HR Notes</h3>
                <div className="notes-list">
                  {candidate.notes.map((note, index) => (
                    <div key={index} className="note-item">
                      <div className="note-header">
                        <span className="note-author">{note.author}</span>
                        <span className="note-date">{note.date}</span>
                      </div>
                      <p className="note-text">{note.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfile;



