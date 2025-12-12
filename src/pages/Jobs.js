import React, { useState } from 'react';
import { EyeIcon, EditIcon, ShareIcon } from '../components/Icons';
import './Jobs.css';

const Jobs = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [jobFormData, setJobFormData] = useState({
    title: '',
    location: '',
    type: '',
    department: '',
    description: '',
    requirements: ''
  });

  const jobs = [
    { id: 1, title: 'Tour Guide', location: 'Islamabad', type: 'Full-time', applicants: 45, status: 'Active', posted: '2024-01-10' },
    { id: 2, title: 'Field Coordinator', location: 'Lahore', type: 'Full-time', applicants: 32, status: 'Active', posted: '2024-01-12' },
    { id: 3, title: 'Driver', location: 'Karachi', type: 'Full-time', applicants: 28, status: 'Active', posted: '2024-01-08' },
    { id: 4, title: 'HR Manager', location: 'Islamabad', type: 'Full-time', applicants: 15, status: 'Active', posted: '2024-01-15' },
    { id: 5, title: 'Tour Guide', location: 'Hunza', type: 'Part-time', applicants: 12, status: 'Draft', posted: '2024-01-18' },
  ];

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
    // Here you would typically send the data to your backend
    console.log('Job created:', jobFormData);
    alert('Job posting created successfully!');
    setShowCreateForm(false);
    setJobFormData({
      title: '',
      location: '',
      type: '',
      department: '',
      description: '',
      requirements: ''
    });
  };

  const handleViewJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      alert(`Viewing job: ${job.title}\nLocation: ${job.location}\nType: ${job.type}\nApplicants: ${job.applicants}`);
    }
  };

  const handleEditJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      alert(`Editing job: ${job.title}\nThis would open an edit form in a real application.`);
    }
  };

  const handleShareJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      const shareUrl = `${window.location.origin}/portal?job=${jobId}`;
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert(`Job link copied to clipboard: ${shareUrl}`);
      }).catch(() => {
        alert(`Share URL: ${shareUrl}`);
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
        <button className="btn-primary" onClick={() => setShowCreateForm(!showCreateForm)}>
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
                  <div className="job-actions">
                    <button className="action-icon" onClick={() => handleViewJob(job.id)} title="View Job">
                      <EyeIcon size={18} />
                    </button>
                    <button className="action-icon" onClick={() => handleEditJob(job.id)} title="Edit Job">
                      <EditIcon size={18} />
                    </button>
                    <button className="action-icon" onClick={() => handleShareJob(job.id)} title="Share Job">
                      <ShareIcon size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Jobs;
