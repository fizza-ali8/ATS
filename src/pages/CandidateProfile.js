import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MailIcon, PhoneIcon, MapPinIcon, FileIcon } from '../components/Icons';
import Toast from '../components/Toast';
import './CandidateProfile.css';

const CandidateProfile = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [interviewData, setInterviewData] = useState({
    date: '',
    time: '',
    location: '',
    notes: ''
  });
  const [upcomingInterviews, setUpcomingInterviews] = useState(() => {
    try {
      const stored = localStorage.getItem('upcomingInterviews');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('upcomingInterviews', JSON.stringify(upcomingInterviews));
  }, [upcomingInterviews]);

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

  const handleAddNote = () => {
    setNoteText('');
    setShowNoteModal(true);
  };

  const handleSubmitNote = () => {
    if (noteText.trim()) {
      setToast({ message: `Note added for ${candidate.name}`, type: 'success' });
      setShowNoteModal(false);
      setNoteText('');
    }
  };

  const handleScheduleInterview = () => {
    setInterviewData({
      date: '',
      time: '',
      location: '',
      notes: ''
    });
    setShowInterviewModal(true);
  };

  const handleSubmitInterview = () => {
    if (interviewData.date && interviewData.time) {
      const newInterview = {
        id: Date.now(),
        candidateId: candidate.id,
        candidateName: candidate.name,
        date: interviewData.date,
        time: interviewData.time,
        location: interviewData.location || 'TBD',
        notes: interviewData.notes || ''
      };
      setUpcomingInterviews((prev) => [...prev, newInterview]);
      setToast({ message: `Interview scheduled for ${candidate.name}`, type: 'success' });
      setShowInterviewModal(false);
      setInterviewData({
        date: '',
        time: '',
        location: '',
        notes: ''
      });
    } else {
      setToast({ message: 'Please fill in date and time.', type: 'error' });
    }
  };

  const handleDownloadResume = () => {
    const blob = new Blob(['Resume content'], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = candidate.resume;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handlePlayVideo = () => {
    setToast({ message: 'Video player preview would open here.', type: 'info' });
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <Link to="/candidates" className="back-link">← Back to Candidates</Link>
        <div className="profile-actions">
          <button className="btn-secondary" onClick={handleAddNote}>Add Note</button>
          <button className="btn-primary" onClick={handleScheduleInterview}>Schedule Interview</button>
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
                <div className="video-player" onClick={handlePlayVideo} style={{ cursor: 'pointer' }}>
                  <div className="video-placeholder">
                    <span className="play-icon">▶</span>
                    <p>Play Video</p>
                  </div>
                </div>
              </div>
            )}

            <div className="resume-section">
              <h4>Resume</h4>
              <button 
                className="resume-link" 
                onClick={handleDownloadResume}
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', width: '100%' }}
              >
                <FileIcon size={18} /> {candidate.resume}
              </button>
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

            <div className="section upcoming-interviews">
              <div className="section-header">
                <h3>Upcoming Interviews</h3>
                <button className="btn-secondary" onClick={handleScheduleInterview}>Schedule</button>
              </div>
              {upcomingInterviews.filter(i => i.candidateId === candidate.id).length === 0 ? (
                <p className="muted-text">No interviews scheduled yet.</p>
              ) : (
                <div className="interview-list">
                  {upcomingInterviews
                    .filter(i => i.candidateId === candidate.id)
                    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
                    .map((item) => (
                      <div key={item.id} className="interview-card">
                        <div className="interview-date">
                          <div className="day">{new Date(item.date).getDate()}</div>
                          <div className="month">{new Date(item.date).toLocaleString('default', { month: 'short' })}</div>
                        </div>
                        <div className="interview-meta">
                          <div className="meta-line">
                            <strong>{item.time}</strong> · {item.location}
                          </div>
                          {item.notes && <div className="meta-notes">{item.notes}</div>}
                        </div>
                        <div className="interview-badge">Scheduled</div>
                      </div>
                    ))}
                </div>
              )}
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

      {showNoteModal && (
        <div className="modal-overlay" onClick={() => setShowNoteModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Note for {candidate.name}</h3>
              <button className="modal-close" onClick={() => setShowNoteModal(false)}>×</button>
            </div>
            <div className="form-group">
              <label>Note</label>
              <textarea
                rows="6"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Enter your note here..."
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid rgba(93, 78, 55, 0.2)', fontFamily: 'inherit' }}
              />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => {
                setShowNoteModal(false);
                setNoteText('');
              }}>Cancel</button>
              <button className="btn-primary" onClick={handleSubmitNote}>Save Note</button>
            </div>
          </div>
        </div>
      )}

      {showInterviewModal && (
        <div className="modal-overlay" onClick={() => setShowInterviewModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Schedule Interview for {candidate.name}</h3>
              <button className="modal-close" onClick={() => setShowInterviewModal(false)}>×</button>
            </div>
            <div className="form-group">
              <label>Date *</label>
              <input
                type="date"
                value={interviewData.date}
                onChange={(e) => setInterviewData({...interviewData, date: e.target.value})}
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid rgba(93, 78, 55, 0.2)', fontFamily: 'inherit' }}
              />
            </div>
            <div className="form-group">
              <label>Time *</label>
              <input
                type="time"
                value={interviewData.time}
                onChange={(e) => setInterviewData({...interviewData, time: e.target.value})}
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid rgba(93, 78, 55, 0.2)', fontFamily: 'inherit' }}
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={interviewData.location}
                onChange={(e) => setInterviewData({...interviewData, location: e.target.value})}
                placeholder="Interview location or video call link"
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid rgba(93, 78, 55, 0.2)', fontFamily: 'inherit' }}
              />
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea
                rows="4"
                value={interviewData.notes}
                onChange={(e) => setInterviewData({...interviewData, notes: e.target.value})}
                placeholder="Additional notes for the interview"
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid rgba(93, 78, 55, 0.2)', fontFamily: 'inherit' }}
              />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => {
                setShowInterviewModal(false);
                setInterviewData({
                  date: '',
                  time: '',
                  location: '',
                  notes: ''
                });
              }}>Cancel</button>
              <button className="btn-primary" onClick={handleSubmitInterview}>Schedule Interview</button>
          </div>
        </div>
      </div>
      )}

      {toast?.message && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default CandidateProfile;



