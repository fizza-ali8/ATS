import React, { useState } from 'react';
import { UsersIcon, BriefcaseIcon, SettingsIcon, ShieldIcon, PlusIcon, EditIcon, TrashIcon } from '../components/Icons';
import Toast from '../components/Toast';
import './Admin.css';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [toast, setToast] = useState(null);

  const [users, setUsers] = useState([
    { id: 1, name: 'Hani Manager', email: 'hani@company.com', role: 'HR Manager', status: 'Active', lastLogin: '2 hours ago' },
    { id: 2, name: 'Ahmed Recruiter', email: 'ahmed@company.com', role: 'Recruiter', status: 'Active', lastLogin: '1 day ago' },
    { id: 3, name: 'Sara Admin', email: 'sara@company.com', role: 'Admin', status: 'Active', lastLogin: '30 min ago' },
    { id: 4, name: 'Ali Recruiter', email: 'ali@company.com', role: 'Recruiter', status: 'Inactive', lastLogin: '5 days ago' },
  ]);

  const [jobs, setJobs] = useState([
    { id: 1, title: 'Tour Guide', location: 'Islamabad', status: 'Active', applicants: 45, postedDate: '2024-01-15' },
    { id: 2, title: 'Field Coordinator', location: 'Lahore', status: 'Active', applicants: 32, postedDate: '2024-01-20' },
    { id: 3, title: 'Driver', location: 'Karachi', status: 'Closed', applicants: 28, postedDate: '2024-01-10' },
  ]);

  const roles = ['Admin', 'HR Manager', 'Recruiter'];

  const handleAddUser = () => {
    setSelectedUser(null);
    setShowUserModal(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
      setToast({ message: 'User deleted successfully', type: 'success' });
    }
  };

  const handleSaveUser = (userData) => {
    if (selectedUser) {
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...userData } : u));
      setToast({ message: 'User updated successfully', type: 'success' });
    } else {
      const newUser = {
        id: Math.max(...users.map(u => u.id), 0) + 1,
        ...userData,
        status: 'Active',
        lastLogin: 'Never'
      };
      setUsers([...users, newUser]);
      setToast({ message: 'User added successfully', type: 'success' });
    }
    setShowUserModal(false);
    setSelectedUser(null);
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <p>Manage users, jobs, and system settings</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <UsersIcon size={18} /> User Management
        </button>
        <button 
          className={`admin-tab ${activeTab === 'jobs' ? 'active' : ''}`}
          onClick={() => setActiveTab('jobs')}
        >
          <BriefcaseIcon size={18} /> Job Postings
        </button>
        <button 
          className={`admin-tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <SettingsIcon size={18} /> System Settings
        </button>
        <button 
          className={`admin-tab ${activeTab === 'permissions' ? 'active' : ''}`}
          onClick={() => setActiveTab('permissions')}
        >
          <ShieldIcon size={18} /> Roles & Permissions
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'users' && (
          <div className="admin-section">
            <div className="section-header">
              <h3>Users</h3>
              <button className="btn-primary" onClick={handleAddUser}>
                <PlusIcon size={18} /> Add User
              </button>
            </div>
            <div className="users-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Login</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className="role-badge">{user.role}</span>
                      </td>
                      <td>
                        <span className={`status-badge ${user.status.toLowerCase()}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>{user.lastLogin}</td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="action-btn-icon" 
                            onClick={() => handleEditUser(user)}
                            title="Edit"
                          >
                            <EditIcon size={16} />
                          </button>
                          <button 
                            className="action-btn-icon delete" 
                            onClick={() => handleDeleteUser(user.id)}
                            title="Delete"
                          >
                            <TrashIcon size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="admin-section">
            <div className="section-header">
              <h3>Job Postings</h3>
              <button className="btn-primary" onClick={() => setShowJobModal(true)}>
                <PlusIcon size={18} /> Add Job
              </button>
            </div>
            <div className="jobs-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Applicants</th>
                    <th>Posted Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map(job => (
                    <tr key={job.id}>
                      <td>{job.title}</td>
                      <td>{job.location}</td>
                      <td>
                        <span className={`status-badge ${job.status.toLowerCase()}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>{job.applicants}</td>
                      <td>{job.postedDate}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-btn-icon" title="Edit">
                            <EditIcon size={16} />
                          </button>
                          <button className="action-btn-icon delete" title="Delete">
                            <TrashIcon size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="admin-section">
            <h3>System Settings</h3>
            <div className="settings-grid">
              <div className="setting-card">
                <h4>Email Configuration</h4>
                <p>Configure SMTP settings for email notifications</p>
                <button className="btn-secondary">Configure</button>
              </div>
              <div className="setting-card">
                <h4>WhatsApp Integration</h4>
                <p>Set up WhatsApp Cloud API credentials</p>
                <button className="btn-secondary">Configure</button>
              </div>
              <div className="setting-card">
                <h4>Storage Settings</h4>
                <p>Manage file storage and video processing</p>
                <button className="btn-secondary">Configure</button>
              </div>
              <div className="setting-card">
                <h4>AI Features</h4>
                <p>Enable/disable AI-powered features</p>
                <button className="btn-secondary">Configure</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'permissions' && (
          <div className="admin-section">
            <h3>Roles & Permissions</h3>
            <div className="permissions-table">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Manage Jobs</th>
                    <th>Manage Candidates</th>
                    <th>Send Communications</th>
                    <th>View Analytics</th>
                    <th>Manage Users</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Admin</strong></td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                  </tr>
                  <tr>
                    <td><strong>HR Manager</strong></td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✗</td>
                  </tr>
                  <tr>
                    <td><strong>Recruiter</strong></td>
                    <td>✗</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✗</td>
                    <td>✗</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showUserModal && (
        <UserModal
          user={selectedUser}
          roles={roles}
          onClose={() => {
            setShowUserModal(false);
            setSelectedUser(null);
          }}
          onSave={handleSaveUser}
        />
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

const UserModal = ({ user, roles, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'Recruiter',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{user ? 'Edit User' : 'Add New User'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Role *</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              required
            >
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
          {!user && (
            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required={!user}
              />
            </div>
          )}
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;

