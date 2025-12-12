import React, { useState } from 'react';
import { MapPinIcon, FileIcon, VideoIcon } from '../components/Icons';
import './CandidatePortal.css';

const CandidatePortal = () => {
  const [isUrdu, setIsUrdu] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    experience: '',
    skills: ''
  });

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
    console.log('Application submitted:', { ...formData, jobId: selectedJob?.id });
    alert(isUrdu ? 'درخواست کامیابی سے جمع ہو گئی!' : 'Application submitted successfully!');
    setShowApplicationForm(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      experience: '',
      skills: ''
    });
    setSelectedJob(null);
  };

  return (
    <div className="portal-page" dir={isUrdu ? 'rtl' : 'ltr'}>
      <header className="portal-header">
        <div className="portal-logo">
          <h1>Career Portal</h1>
          <p>Join Our Team</p>
        </div>
        <button className="lang-toggle-portal" onClick={() => setIsUrdu(!isUrdu)}>
          {isUrdu ? 'English' : 'اردو'}
        </button>
      </header>

      {!showApplicationForm ? (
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
                  <button className="btn-share">📤 Share</button>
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
                    <button type="button" className="upload-btn">Choose File</button>
                  </div>
                </div>
                <div className="upload-area">
                  <div className="upload-box video-upload">
                    <span className="upload-icon"><VideoIcon size={24} /></span>
                    <p>{isUrdu ? 'ویڈیو تعارف اپ لوڈ کریں (MP4, MOV)' : 'Upload Video Introduction (MP4, MOV)'}</p>
                    <button type="button" className="upload-btn">Choose Video</button>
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
                <button type="button" className="btn-cancel" onClick={() => setShowApplicationForm(false)}>
                  {isUrdu ? 'منسوخ' : 'Cancel'}
                </button>
                <button type="submit" className="btn-submit">
                  {isUrdu ? 'درخواست جمع کروائیں' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidatePortal;

