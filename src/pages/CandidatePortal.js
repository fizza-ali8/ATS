import React, { useState } from 'react';
import { MapPinIcon, FileIcon, VideoIcon } from '../components/Icons';
import Toast from '../components/Toast';
import './CandidatePortal.css';

const CandidatePortal = () => {
  const [isUrdu, setIsUrdu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications] = useState([
    { id: 1, jobTitle: 'Tour Guide', location: 'Islamabad', status: 'Screening', appliedDate: '2024-01-15' },
    { id: 2, jobTitle: 'Field Coordinator', location: 'Lahore', status: 'Applied', appliedDate: '2024-01-20' },
  ]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    experience: '',
    skills: ''
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [toast, setToast] = useState(null);

  const jobs = [
    { id: 1, title: 'Tour Guide', location: 'Islamabad', type: 'Full-time', description: 'Lead groups of tourists and provide excellent service' },
    { id: 2, title: 'Field Coordinator', location: 'Lahore', type: 'Full-time', description: 'Coordinate field operations and manage teams' },
    { id: 3, title: 'Driver', location: 'Karachi', type: 'Full-time', description: 'Transport services with valid license' },
    { id: 4, title: 'Tour Guide', location: 'Hunza', type: 'Part-time', description: 'Seasonal tour guide position' },
  ];

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    const applicationData = {
      ...formData,
      jobId: selectedJob?.id,
      resumeFile: resumeFile?.name,
      videoFile: videoFile?.name
    };
    console.log('Application submitted:', applicationData);
    
    setShowSuccessMessage(true);
    setTimeout(() => {
    setShowApplicationForm(false);
      setShowSuccessMessage(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      experience: '',
      skills: ''
    });
      setResumeFile(null);
      setVideoFile(null);
    setSelectedJob(null);
    }, 2000);
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type === 'application/pdf' || file.name.endsWith('.docx') || file.name.endsWith('.doc')) {
        setResumeFile(file);
      } else {
        setToast({ message: isUrdu ? 'صرف PDF یا DOCX فائلیں قبول کی جاتی ہیں' : 'Only PDF or DOCX files are accepted', type: 'error' });
      }
    }
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('video/') || file.name.endsWith('.mp4') || file.name.endsWith('.mov')) {
        setVideoFile(file);
      } else {
        setToast({ message: isUrdu ? 'صرف MP4 یا MOV فائلیں قبول کی جاتی ہیں' : 'Only MP4 or MOV files are accepted', type: 'error' });
      }
    }
  };

  const handleShare = (job) => {
    const shareUrl = `${window.location.origin}/portal?job=${job.id}`;
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job: ${job.title}`,
        url: shareUrl
      }).catch(() => {
        navigator.clipboard.writeText(shareUrl).then(() => {
          setToast({ message: isUrdu ? 'لنک کاپی ہو گیا!' : 'Link copied to clipboard!', type: 'success' });
        });
      });
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setToast({ message: isUrdu ? 'لنک کاپی ہو گیا!' : 'Link copied to clipboard!', type: 'success' });
      }).catch(() => {
        setToast({ message: isUrdu ? `شیئر لنک: ${shareUrl}` : `Share URL: ${shareUrl}`, type: 'info' });
      });
    }
  };

  return (
    <div className="portal-page" dir={isUrdu ? 'rtl' : 'ltr'}>
      <header className="portal-header">
        <div className="portal-logo">
          <h1>Career Portal</h1>
          <p>Join Our Team</p>
        </div>
        <div className="portal-header-actions">
          {isLoggedIn && (
            <button className="portal-btn" onClick={() => setShowApplicationForm('tracking')}>
              {isUrdu ? 'اپنی درخواستیں دیکھیں' : 'Track Applications'}
            </button>
          )}
        <button className="lang-toggle-portal" onClick={() => setIsUrdu(!isUrdu)}>
          {isUrdu ? 'English' : 'اردو'}
        </button>
          {!isLoggedIn ? (
            <button className="portal-btn login-btn" onClick={() => setShowLoginModal(true)}>
              {isUrdu ? 'لاگ ان' : 'Login'}
            </button>
          ) : (
            <button className="portal-btn logout-btn" onClick={() => setIsLoggedIn(false)}>
              {isUrdu ? 'لاگ آؤٹ' : 'Logout'}
            </button>
          )}
        </div>
      </header>

      {showLoginModal && (
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLogin={() => {
            setIsLoggedIn(true);
            setShowLoginModal(false);
          }}
          isUrdu={isUrdu}
          showToast={(msg, type='info') => setToast({ message: msg, type })}
        />
      )}

      {showApplicationForm === 'tracking' && isLoggedIn ? (
        <div className="application-tracking">
          <div className="tracking-header">
            <h2>{isUrdu ? 'میری درخواستیں' : 'My Applications'}</h2>
            <button className="close-btn" onClick={() => setShowApplicationForm(false)}>×</button>
          </div>
          <div className="applications-list">
            {applications.map(app => (
              <div key={app.id} className="application-card">
                <div className="app-card-header">
                  <h3>{app.jobTitle}</h3>
                  <span className={`status-badge ${app.status.toLowerCase()}`}>{app.status}</span>
                </div>
                <div className="app-card-body">
                  <p><strong>{isUrdu ? 'مقام:' : 'Location:'}</strong> {app.location}</p>
                  <p><strong>{isUrdu ? 'درخواست کی تاریخ:' : 'Applied Date:'}</strong> {app.appliedDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : !showApplicationForm ? (
        <>
          <div className="portal-hero">
            <h2>{isUrdu ? 'وظائف تلاش کریں' : 'Find Your Dream Job'}</h2>
            <p>{isUrdu ? 'ہمارے ساتھ شامل ہوں اور اپنے کیریئر کو آگے بڑھائیں' : 'Join us and advance your career'}</p>
          </div>

          <div className="jobs-grid">
            {jobs.map(job => (
              <div key={job.id} className="job-card">
                <div className="job-card-header">
                  <h3>{job.title}</h3>
                  <span className="job-type">{job.type}</span>
                </div>
                <div className="job-card-body">
                  <div className="job-meta">
                    <span className="job-location"><MapPinIcon size={16} /> {job.location}</span>
                  </div>
                  <p className="job-description">{job.description}</p>
                </div>
                <div className="job-card-footer">
                  <button className="btn-apply" onClick={() => handleApply(job)}>
                    {isUrdu ? 'درخواست دیں' : 'Apply Now'}
                  </button>
                  <button className="btn-share" onClick={() => handleShare(job)}>📤 Share</button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="application-form-container">
          <div className="application-form">
            <div className="form-header">
              <h2>{isUrdu ? 'درخواست فارم' : 'Application Form'}</h2>
              <button className="close-btn" onClick={() => setShowApplicationForm(false)}>×</button>
            </div>
            <form onSubmit={handleFormSubmit}>
              <div className="form-section">
                <h3>{isUrdu ? 'ذاتی معلومات' : 'Personal Information'}</h3>
                <div className="form-row">
                  <div className="form-field">
                    <label>{isUrdu ? 'نام' : 'Full Name'}</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                  <div className="form-field">
                    <label>{isUrdu ? 'ای میل' : 'Email'}</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>{isUrdu ? 'فون نمبر' : 'Phone Number'}</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                  <div className="form-field">
                    <label>{isUrdu ? 'مقام' : 'Location'}</label>
                    <select 
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">{isUrdu ? 'منتخب کریں' : 'Select'}</option>
                      <option>Islamabad</option>
                      <option>Lahore</option>
                      <option>Karachi</option>
                      <option>Hunza</option>
                      <option>Swat</option>
                      <option>Peshawar</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>{isUrdu ? 'فائلیں اپ لوڈ کریں' : 'Upload Files'}</h3>
                <div className="upload-area">
                  <div className="upload-box">
                    <span className="upload-icon"><FileIcon size={24} /></span>
                    <p>{isUrdu ? 'CV/Resume اپ لوڈ کریں (PDF, DOCX)' : 'Upload CV/Resume (PDF, DOCX)'}</p>
                    {resumeFile ? (
                      <div style={{ marginTop: '10px', color: '#3D2F1F', fontWeight: '600' }}>
                        ✓ {resumeFile.name}
                      </div>
                    ) : null}
                    <input
                      type="file"
                      id="resume-upload"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      style={{ display: 'none' }}
                    />
                    <label htmlFor="resume-upload" style={{ marginTop: '10px', display: 'inline-block' }}>
                      <span className="upload-btn" style={{ cursor: 'pointer', display: 'inline-block' }}>
                        {resumeFile ? 'Change File' : 'Choose File'}
                      </span>
                    </label>
                  </div>
                </div>
                <div className="upload-area">
                  <div className="upload-box video-upload">
                    <span className="upload-icon"><VideoIcon size={24} /></span>
                    <p>{isUrdu ? 'ویڈیو تعارف اپ لوڈ کریں (MP4, MOV)' : 'Upload Video Introduction (MP4, MOV)'}</p>
                    {videoFile ? (
                      <div style={{ marginTop: '10px', color: '#3D2F1F', fontWeight: '600' }}>
                        ✓ {videoFile.name}
                      </div>
                    ) : null}
                    <input
                      type="file"
                      id="video-upload"
                      accept="video/mp4,video/mov,video/*"
                      onChange={handleVideoUpload}
                      style={{ display: 'none' }}
                    />
                    <label htmlFor="video-upload" style={{ marginTop: '10px', display: 'inline-block' }}>
                      <span className="upload-btn" style={{ cursor: 'pointer', display: 'inline-block' }}>
                        {videoFile ? 'Change Video' : 'Choose Video'}
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>{isUrdu ? 'اضافی معلومات' : 'Additional Information'}</h3>
                <div className="form-field">
                  <label>{isUrdu ? 'تجربہ (سالوں میں)' : 'Experience (Years)'}</label>
                  <input 
                    type="number" 
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    min="0" 
                  />
                </div>
                <div className="form-field">
                  <label>{isUrdu ? 'مہارتیں' : 'Skills'}</label>
                  <textarea 
                    rows="4" 
                    name="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                    placeholder={isUrdu ? 'اپنی مہارتیں درج کریں' : 'Enter your skills'}
                  ></textarea>
                </div>
              </div>

              {selectedJob && (
                <div className="form-section">
                  <h3>{isUrdu ? 'درخواست دی جا رہی ہے' : 'Applying For'}</h3>
                  <p><strong>{selectedJob.title}</strong> - {selectedJob.location}</p>
                </div>
              )}

              <div className="form-actions-portal">
                <button type="button" className="btn-cancel" onClick={() => {
                  setShowApplicationForm(false);
                  setResumeFile(null);
                  setVideoFile(null);
                }}>
                  {isUrdu ? 'منسوخ' : 'Cancel'}
                </button>
                <button type="submit" className="btn-submit">
                  {isUrdu ? 'درخواست جمع کروائیں' : 'Submit Application'}
                </button>
              </div>
            </form>
            {showSuccessMessage && (
              <div style={{
                marginTop: '20px',
                padding: '15px',
                background: '#28a745',
                color: 'white',
                borderRadius: '8px',
                textAlign: 'center',
                fontWeight: '600'
              }}>
                {isUrdu ? '✓ درخواست کامیابی سے جمع ہو گئی!' : '✓ Application submitted successfully!'}
              </div>
            )}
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

const LoginModal = ({ isOpen, onClose, onLogin, isUrdu, showToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would authenticate with backend
    if (email && password) {
      onLogin();
    } else {
      showToast?.(isUrdu ? 'براہ کرم ای میل اور پاس ورڈ درج کریں' : 'Please enter email and password', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content login-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{isUrdu ? 'لاگ ان' : 'Login'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{isUrdu ? 'ای میل' : 'Email'}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>{isUrdu ? 'پاس ورڈ' : 'Password'}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              {isUrdu ? 'منسوخ' : 'Cancel'}
            </button>
            <button type="submit" className="btn-primary">
              {isUrdu ? 'لاگ ان' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CandidatePortal;

