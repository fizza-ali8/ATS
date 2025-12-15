import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, EditIcon, ShareIcon, MailIcon, MessageSquareIcon } from '../components/Icons';
import Toast from '../components/Toast';
import '../components/ActionButtons.css';
import './Jobs.css';

const Jobs = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobFormData, setJobFormData] = useState({
    title: '',
    location: '',
    type: '',
    department: '',
    description: '',
    requirements: ''
  });
  const [toast, setToast] = useState(null);

  const [jobs, setJobs] = useState([
    { id: 1, title: 'Tour Guide', location: 'Islamabad', type: 'Full-time', applicants: 45, status: 'Active', posted: '2024-01-10', department: 'Operations', description: 'Lead groups of tourists and provide excellent service', requirements: '3+ years experience, valid license' },
    { id: 2, title: 'Field Coordinator', location: 'Lahore', type: 'Full-time', applicants: 32, status: 'Active', posted: '2024-01-12', department: 'Operations', description: 'Coordinate field operations and manage teams', requirements: 'Bachelor degree, leadership skills' },
    { id: 3, title: 'Driver', location: 'Karachi', type: 'Full-time', applicants: 28, status: 'Active', posted: '2024-01-08', department: 'Operations', description: 'Transport services with valid license', requirements: 'Valid driving license, 5+ years experience' },
    { id: 4, title: 'HR Manager', location: 'Islamabad', type: 'Full-time', applicants: 15, status: 'Active', posted: '2024-01-15', department: 'HR', description: 'Manage HR operations and recruitment', requirements: 'MBA in HR, 5+ years experience' },
    { id: 5, title: 'Tour Guide', location: 'Hunza', type: 'Part-time', applicants: 12, status: 'Draft', posted: '2024-01-18', department: 'Operations', description: 'Seasonal tour guide position', requirements: 'Local knowledge, communication skills' },
  ]);

  const getStatusColor = (status) => {
    return status === 'Active' ? '#28a745' : '#6c757d';
  };

  const handleJobInputChange = (e) => {
    const { name, value } = e.target;
    setJobFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleJobFormSubmit = (e) => {
    e.preventDefault();
    if (selectedJob) {
      // Edit existing job
      setJobs(jobs.map(job => 
        job.id === selectedJob.id 
          ? { ...job, ...jobFormData, posted: job.posted }
          : job
      ));
      setShowEditModal(false);
    } else {
      // Create new job
      const newJob = {
        id: Math.max(...jobs.map(j => j.id), 0) + 1,
        ...jobFormData,
        applicants: 0,
        status: 'Active',
        posted: new Date().toISOString().split('T')[0]
      };
      setJobs([...jobs, newJob]);
    setShowCreateForm(false);
    }
    setJobFormData({
      title: '',
      location: '',
      type: '',
      department: '',
      description: '',
      requirements: ''
    });
    setSelectedJob(null);
  };

  const handleViewJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      setSelectedJob(job);
      setShowViewModal(true);
    }
  };

  const handleEditJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      setSelectedJob(job);
      setJobFormData({
        title: job.title,
        location: job.location,
        type: job.type,
        department: job.department || '',
        description: job.description || '',
        requirements: job.requirements || ''
      });
      setShowEditModal(true);
    }
  };

  // const handleDeleteJob = (jobId) => {
  //   if (window.confirm('Are you sure you want to delete this job posting?')) {
  //     setJobs(jobs.filter(j => j.id !== jobId));
  //   }
  // }; // Reserved for future use

  const handleShareJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      const shareUrl = `${window.location.origin}/portal?job=${jobId}`;
      navigator.clipboard.writeText(shareUrl).then(() => {
        setToast({ message: 'Job link copied to clipboard', type: 'success' });
      }).catch(() => {
        setToast({ message: `Share URL: ${shareUrl}`, type: 'info' });
      });
    }
  };

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <div>
          <h2>Job Postings</h2>
          <p>Manage and track all your job openings</p>
        </div>
        <button className="btn-primary" onClick={() => {
          setShowCreateForm(!showCreateForm);
          setSelectedJob(null);
          setJobFormData({
            title: '',
            location: '',
            type: '',
            department: '',
            description: '',
            requirements: ''
          });
        }}>
          + Create Job Posting
        </button>
      </div>

      {showCreateForm && (
        <div className="create-job-form">
          <h3>Create New Job Posting</h3>
          <form onSubmit={handleJobFormSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Job Title</label>
                <input 
                  type="text" 
                  name="title"
                  value={jobFormData.title}
                  onChange={handleJobInputChange}
                  placeholder="e.g., Tour Guide" 
                  required
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <select 
                  name="location"
                  value={jobFormData.location}
                  onChange={handleJobInputChange}
                  required
                >
                  <option value="">Select Location</option>
                  <option>Islamabad</option>
                  <option>Lahore</option>
                  <option>Karachi</option>
                  <option>Hunza</option>
                  <option>Swat</option>
                  <option>Peshawar</option>
                </select>
              </div>
              <div className="form-group">
                <label>Job Type</label>
                <select 
                  name="type"
                  value={jobFormData.type}
                  onChange={handleJobInputChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                </select>
              </div>
              <div className="form-group">
                <label>Department</label>
                <select 
                  name="department"
                  value={jobFormData.department}
                  onChange={handleJobInputChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option>Operations</option>
                  <option>HR</option>
                  <option>Field Services</option>
                </select>
              </div>
            </div>
            <div className="form-group full-width">
              <label>Job Description</label>
              <textarea 
                rows="6" 
                name="description"
                value={jobFormData.description}
                onChange={handleJobInputChange}
                placeholder="Enter job description..."
                required
              ></textarea>
            </div>
            <div className="form-group full-width">
              <label>Requirements</label>
              <textarea 
                rows="4" 
                name="requirements"
                value={jobFormData.requirements}
                onChange={handleJobInputChange}
                placeholder="Enter requirements..."
                required
              ></textarea>
            </div>
            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => setShowCreateForm(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Create Job</button>
            </div>
          </form>
        </div>
      )}

      <div className="jobs-stats">
        <div className="stat-box">
          <div className="stat-number">{jobs.length}</div>
          <div className="stat-label">Total Jobs</div>
        </div>
        <div className="stat-box">
          <div className="stat-number">{jobs.filter(j => j.status === 'Active').length}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-box">
          <div className="stat-number">{jobs.reduce((sum, j) => sum + j.applicants, 0)}</div>
          <div className="stat-label">Total Applicants</div>
        </div>
      </div>

      <div className="jobs-table-wrapper">
        <table className="jobs-table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Location</th>
              <th>Type</th>
              <th>Applicants</th>
              <th>Status</th>
              <th>Posted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td>
                  <div className="job-title-cell">
                    <strong>{job.title}</strong>
                  </div>
                </td>
                <td>{job.location}</td>
                <td>{job.type}</td>
                <td>
                  <div className="applicants-cell">
                    <span className="applicants-count">{job.applicants}</span>
                    <span className="applicants-label">applicants</span>
                  </div>
                </td>
                <td>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(job.status) }}
                  >
                    {job.status}
                  </span>
                </td>
                <td>{job.posted}</td>
                <td>
                  <div className="action-buttons-group">
                    <button 
                      className="action-view" 
                      onClick={() => handleViewJob(job.id)}
                      title="View Job"
                    >
                      <EyeIcon size={16} />
                    </button>
                    <button 
                      className="action-icon-btn" 
                      onClick={() => handleEditJob(job.id)} 
                      title="Edit Job"
                    >
                      <EditIcon size={16} />
                    </button>
                    <button 
                      className="action-icon-btn" 
                      onClick={() => handleShareJob(job.id)} 
                      title="Share Job"
                    >
                      <ShareIcon size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showViewModal && selectedJob && (
        <div className="modal-overlay" onClick={() => setShowViewModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedJob.title}</h3>
              <button className="modal-close" onClick={() => setShowViewModal(false)}>×</button>
            </div>
            <div className="job-view-content">
              <div className="job-view-section">
                <h4>Job Details</h4>
                <div className="job-view-grid">
                  <div><strong>Location:</strong> {selectedJob.location}</div>
                  <div><strong>Type:</strong> {selectedJob.type}</div>
                  <div><strong>Department:</strong> {selectedJob.department || 'N/A'}</div>
                  <div><strong>Status:</strong> <span style={{ color: getStatusColor(selectedJob.status) }}>{selectedJob.status}</span></div>
                  <div><strong>Applicants:</strong> {selectedJob.applicants}</div>
                  <div><strong>Posted:</strong> {selectedJob.posted}</div>
                </div>
              </div>
              <div className="job-view-section">
                <h4>Description</h4>
                <p>{selectedJob.description || 'No description provided.'}</p>
              </div>
              <div className="job-view-section">
                <h4>Requirements</h4>
                <p>{selectedJob.requirements || 'No requirements specified.'}</p>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => {
                setShowViewModal(false);
                handleEditJob(selectedJob.id);
              }}>Edit</button>
              <button className="btn-primary" onClick={() => setShowViewModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && selectedJob && (
        <div className="modal-overlay" onClick={() => {
          setShowEditModal(false);
          setSelectedJob(null);
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Job Posting</h3>
              <button className="modal-close" onClick={() => {
                setShowEditModal(false);
                setSelectedJob(null);
              }}>×</button>
            </div>
            <form onSubmit={handleJobFormSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Job Title</label>
                  <input 
                    type="text" 
                    name="title"
                    value={jobFormData.title}
                    onChange={handleJobInputChange}
                    placeholder="e.g., Tour Guide" 
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <select 
                    name="location"
                    value={jobFormData.location}
                    onChange={handleJobInputChange}
                    required
                  >
                    <option value="">Select Location</option>
                    <option>Islamabad</option>
                    <option>Lahore</option>
                    <option>Karachi</option>
                    <option>Hunza</option>
                    <option>Swat</option>
                    <option>Peshawar</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Job Type</label>
                  <select 
                    name="type"
                    value={jobFormData.type}
                    onChange={handleJobInputChange}
                    required
                  >
                    <option value="">Select Type</option>
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <select 
                    name="department"
                    value={jobFormData.department}
                    onChange={handleJobInputChange}
                    required
                  >
                    <option value="">Select Department</option>
                    <option>Operations</option>
                    <option>HR</option>
                    <option>Field Services</option>
                  </select>
                </div>
              </div>
              <div className="form-group full-width">
                <label>Job Description</label>
                <textarea 
                  rows="6" 
                  name="description"
                  value={jobFormData.description}
                  onChange={handleJobInputChange}
                  placeholder="Enter job description..."
                  required
                ></textarea>
              </div>
              <div className="form-group full-width">
                <label>Requirements</label>
                <textarea 
                  rows="4" 
                  name="requirements"
                  value={jobFormData.requirements}
                  onChange={handleJobInputChange}
                  placeholder="Enter requirements..."
                  required
                ></textarea>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => {
                  setShowEditModal(false);
                  setSelectedJob(null);
                }}>Cancel</button>
                <button type="submit" className="btn-primary">Update Job</button>
              </div>
            </form>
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

export default Jobs;
