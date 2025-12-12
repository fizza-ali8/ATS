import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon, VideoIcon, PlusIcon } from '../components/Icons';
import './Candidates.css';

const Candidates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterExperience, setFilterExperience] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const candidates = [
    { id: 1, name: 'Ahmed Khan', position: 'Tour Guide', location: 'Islamabad', experience: '3 years', status: 'Screening', video: true, score: 85 },
    { id: 2, name: 'Sara Ali', position: 'Field Coordinator', location: 'Lahore', experience: '2 years', status: 'Applied', video: false, score: 72 },
    { id: 3, name: 'Hassan Malik', position: 'Driver', location: 'Karachi', experience: '5 years', status: 'Interview', video: true, score: 90 },
    { id: 4, name: 'Fatima Sheikh', position: 'HR Manager', location: 'Islamabad', experience: '4 years', status: 'Screening', video: true, score: 88 },
    { id: 5, name: 'Ali Raza', position: 'Tour Guide', location: 'Hunza', experience: '2 years', status: 'Applied', video: false, score: 65 },
    { id: 6, name: 'Zainab Ahmed', position: 'Field Coordinator', location: 'Swat', experience: '3 years', status: 'Interview', video: true, score: 82 },
  ];

  const locations = ['all', 'Islamabad', 'Lahore', 'Karachi', 'Hunza', 'Swat', 'Peshawar'];

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filterLocation === 'all' || candidate.location === filterLocation;
    
    let matchesExperience = true;
    if (filterExperience !== 'all') {
      const expYears = parseInt(candidate.experience);
      if (filterExperience === '0-2') {
        matchesExperience = expYears >= 0 && expYears <= 2;
      } else if (filterExperience === '3-5') {
        matchesExperience = expYears >= 3 && expYears <= 5;
      } else if (filterExperience === '5+') {
        matchesExperience = expYears > 5;
      }
    }
    
    return matchesSearch && matchesLocation && matchesExperience;
  });

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCandidates = filteredCandidates.slice(startIndex, endIndex);

  const handleAddCandidate = () => {
    alert('Add Candidate form would open here.\nIn a real application, this would show a form to manually add a candidate.');
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Applied': '#6c757d',
      'Screening': '#ffc107',
      'Interview': '#17a2b8',
      'Final Interview': '#007bff',
      'Hired': '#28a745',
      'Rejected': '#dc3545',
    };
    return colors[status] || '#6c757d';
  };

  return (
    <div className="candidates-page">
      <div className="candidates-header">
        <h2>Candidates</h2>
        <button className="btn-primary" onClick={handleAddCandidate}>
          <PlusIcon size={18} /> Add Candidate
        </button>
      </div>

      <div className="candidates-filters">
        <div className="search-box">
          <span className="search-icon"><SearchIcon size={18} /></span>
          <input
            type="text"
            placeholder="Search by name or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <label>Location:</label>
          <select
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
            className="filter-select"
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>
                {loc === 'all' ? 'All Locations' : loc}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Experience:</label>
          <select 
            className="filter-select"
            value={filterExperience}
            onChange={(e) => {
              setFilterExperience(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="all">All</option>
            <option value="0-2">0-2 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5+">5+ years</option>
          </select>
        </div>
      </div>

      <div className="candidates-table-wrapper">
        <table className="candidates-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Position</th>
              <th>Location</th>
              <th>Experience</th>
              <th>Status</th>
              <th>Score</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedCandidates.map(candidate => (
              <tr key={candidate.id}>
                <td>
                  <div className="candidate-cell">
                    <div className="table-avatar">
                      {candidate.name.charAt(0)}
                    </div>
                    <div>
                      <div className="candidate-name-cell">{candidate.name}</div>
                      {candidate.video && (
                        <span className="video-indicator"><VideoIcon size={14} /> Video</span>
                      )}
                    </div>
                  </div>
                </td>
                <td>{candidate.position}</td>
                <td>{candidate.location}</td>
                <td>{candidate.experience}</td>
                <td>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(candidate.status) }}
                  >
                    {candidate.status}
                  </span>
                </td>
                <td>
                  <div className="score-cell">
                    <div className="score-value">{candidate.score}</div>
                    <div className="score-bar">
                      <div
                        className="score-fill"
                        style={{ width: `${candidate.score}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td>
                  <Link to={`/candidates/${candidate.id}`} className="view-link">
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="candidates-pagination">
        <button 
          className="page-btn" 
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span className="page-info">Page {currentPage} of {totalPages || 1}</span>
        <button 
          className="page-btn" 
          onClick={handleNextPage}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Candidates;
