import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon, VideoIcon, PlusIcon, MailIcon, MessageSquareIcon, EyeIcon } from '../components/Icons';
import CommunicationModal from '../components/CommunicationModal';
import { useLanguage } from '../contexts/LanguageContext';
import '../components/ActionButtons.css';
import './Candidates.css';

const Candidates = () => {
  const { isUrdu, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [keywordFilter, setKeywordFilter] = useState('');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterExperience, setFilterExperience] = useState('all');
  const [filterScore, setFilterScore] = useState('all');
  const [filterVideo, setFilterVideo] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [newCandidate, setNewCandidate] = useState({
    name: '',
    position: '',
    location: '',
    experience: '',
    status: 'Applied',
    video: false,
    score: 0
  });
  const itemsPerPage = 5;

  const [candidates, setCandidates] = useState([
    { id: 1, name: 'Ahmed Khan', position: 'Tour Guide', location: 'Islamabad', experience: '3 years', status: 'Screening', video: true, score: 85, skills: 'English Speaking, Customer Service, Tourism', languages: 'English, Urdu' },
    { id: 2, name: 'Sara Ali', position: 'Field Coordinator', location: 'Lahore', experience: '2 years', status: 'Applied', video: false, score: 72, skills: 'Management, Communication', languages: 'Urdu, English' },
    { id: 3, name: 'Hassan Malik', position: 'Driver', location: 'Karachi', experience: '5 years', status: 'Interview', video: true, score: 90, skills: 'Driving, Safety, Navigation', languages: 'Urdu' },
    { id: 4, name: 'Fatima Sheikh', position: 'HR Manager', location: 'Islamabad', experience: '4 years', status: 'Screening', video: true, score: 88, skills: 'HR Management, Recruitment, English Speaking', languages: 'English, Urdu' },
    { id: 5, name: 'Ali Raza', position: 'Tour Guide', location: 'Hunza', experience: '2 years', status: 'Applied', video: false, score: 65, skills: 'Tourism, Local Knowledge', languages: 'Urdu, Burushaski' },
    { id: 6, name: 'Zainab Ahmed', position: 'Field Coordinator', location: 'Swat', experience: '3 years', status: 'Interview', video: true, score: 82, skills: 'Coordination, English Speaking, Management', languages: 'English, Urdu, Pashto' },
  ]);

  const locations = ['all', 'Islamabad', 'Lahore', 'Karachi', 'Hunza', 'Swat', 'Peshawar'];

  const filteredCandidates = candidates.filter(candidate => {
    // Basic search
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Keyword filter (searches in skills, languages, position)
    const matchesKeyword = !keywordFilter || 
      candidate.skills?.toLowerCase().includes(keywordFilter.toLowerCase()) ||
      candidate.languages?.toLowerCase().includes(keywordFilter.toLowerCase()) ||
      candidate.position.toLowerCase().includes(keywordFilter.toLowerCase());
    
    // Location filter
    const matchesLocation = filterLocation === 'all' || candidate.location === filterLocation;
    
    // Experience filter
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
    
    // Score filter
    let matchesScore = true;
    if (filterScore !== 'all') {
      if (filterScore === 'high') {
        matchesScore = candidate.score >= 80;
      } else if (filterScore === 'medium') {
        matchesScore = candidate.score >= 60 && candidate.score < 80;
      } else if (filterScore === 'low') {
        matchesScore = candidate.score < 60;
      }
    }
    
    // Video filter
    let matchesVideo = true;
    if (filterVideo !== 'all') {
      matchesVideo = filterVideo === 'yes' ? candidate.video : !candidate.video;
    }
    
    return matchesSearch && matchesKeyword && matchesLocation && matchesExperience && matchesScore && matchesVideo;
  });

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCandidates = filteredCandidates.slice(startIndex, endIndex);

  const handleAddCandidate = () => {
    setShowAddModal(true);
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setNewCandidate({
      name: '',
      position: '',
      location: '',
      experience: '',
      status: 'Applied',
      video: false,
      score: 0
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewCandidate(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmitCandidate = (e) => {
    e.preventDefault();
    const candidate = {
      id: Math.max(...candidates.map(c => c.id), 0) + 1,
      ...newCandidate,
      experience: newCandidate.experience + ' years',
      score: parseInt(newCandidate.score) || 0
    };
    setCandidates([...candidates, candidate]);
    handleCloseModal();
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
        <h2>{t('candidates', 'Candidates')}</h2>
        <button className="btn-primary" onClick={handleAddCandidate}>
          <PlusIcon size={18} /> {isUrdu ? 'امیدوار شامل کریں' : 'Add Candidate'}
        </button>
      </div>

      <div className="candidates-filters">
        <div className="search-box">
          <span className="search-icon"><SearchIcon size={18} /></span>
          <input
            type="text"
            placeholder={isUrdu ? 'نام یا عہدہ سے تلاش کریں...' : 'Search by name or position...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <label>{isUrdu ? 'کلیدی الفاظ:' : 'Keywords:'}</label>
          <input
            type="text"
            placeholder={isUrdu ? 'مثلاً: انگریزی بولنا، ٹور گائیڈ' : 'e.g., English Speaking, Tour Guide'}
            value={keywordFilter}
            onChange={(e) => {
              setKeywordFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="filter-input"
          />
        </div>
        <div className="filter-group">
          <label>{isUrdu ? 'مقام:' : 'Location:'}</label>
          <select
            value={filterLocation}
            onChange={(e) => {
              setFilterLocation(e.target.value);
              setCurrentPage(1);
            }}
            className="filter-select"
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>
                {loc === 'all' ? (isUrdu ? 'تمام مقامات' : 'All Locations') : loc}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>{isUrdu ? 'تجربہ:' : 'Experience:'}</label>
          <select 
            className="filter-select"
            value={filterExperience}
            onChange={(e) => {
              setFilterExperience(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="all">{isUrdu ? 'تمام' : 'All'}</option>
            <option value="0-2">{isUrdu ? '0-2 سال' : '0-2 years'}</option>
            <option value="3-5">{isUrdu ? '3-5 سال' : '3-5 years'}</option>
            <option value="5+">{isUrdu ? '5+ سال' : '5+ years'}</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Score:</label>
          <select 
            className="filter-select"
            value={filterScore}
            onChange={(e) => {
              setFilterScore(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="all">All Scores</option>
            <option value="high">High (80+)</option>
            <option value="medium">Medium (60-79)</option>
            <option value="low">Low (&lt;60)</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Video:</label>
          <select 
            className="filter-select"
            value={filterVideo}
            onChange={(e) => {
              setFilterVideo(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="all">All</option>
            <option value="yes">Has Video</option>
            <option value="no">No Video</option>
          </select>
        </div>
      </div>

      <div className="candidates-table-wrapper">
        <table className="candidates-table">
          <thead>
            <tr>
              <th>{isUrdu ? 'امیدوار' : 'Candidate'}</th>
              <th>{isUrdu ? 'عہدہ' : 'Position'}</th>
              <th>{isUrdu ? 'مقام' : 'Location'}</th>
              <th>{isUrdu ? 'تجربہ' : 'Experience'}</th>
              <th>{isUrdu ? 'حالت' : 'Status'}</th>
              <th>{isUrdu ? 'اسکور' : 'Score'}</th>
              <th>{isUrdu ? 'کارروائیاں' : 'Actions'}</th>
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
                  <div className="action-buttons-group">
                    <Link to={`/candidates/${candidate.id}`} className="action-view" title="View Candidate">
                      <EyeIcon size={16} />
                    </Link>
                    <button 
                      className="action-icon-btn" 
                      onClick={() => {
                        setSelectedCandidate(candidate);
                        setShowEmailModal(true);
                      }}
                      title="Send Email"
                    >
                      <MailIcon size={16} />
                    </button>
                    <button 
                      className="action-icon-btn" 
                      onClick={() => {
                        setSelectedCandidate(candidate);
                        setShowWhatsAppModal(true);
                      }}
                      title="Send Message"
                    >
                      <MessageSquareIcon size={16} />
                    </button>
                  </div>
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

      {showAddModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Candidate</h3>
              <button className="modal-close" onClick={handleCloseModal}>×</button>
            </div>
            <form onSubmit={handleSubmitCandidate}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={newCandidate.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Position *</label>
                <input
                  type="text"
                  name="position"
                  value={newCandidate.position}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Location *</label>
                <select
                  name="location"
                  value={newCandidate.location}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Location</option>
                  {locations.filter(loc => loc !== 'all').map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Experience (Years) *</label>
                <input
                  type="number"
                  name="experience"
                  value={newCandidate.experience}
                  onChange={handleInputChange}
                  min="0"
                  required
                />
              </div>
              <div className="form-group">
                <label>Status *</label>
                <select
                  name="status"
                  value={newCandidate.status}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Applied">Applied</option>
                  <option value="Screening">Screening</option>
                  <option value="Interview">Interview</option>
                  <option value="Final Interview">Final Interview</option>
                  <option value="Hired">Hired</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              <div className="form-group">
                <label>Score (0-100)</label>
                <input
                  type="number"
                  name="score"
                  value={newCandidate.score}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                />
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="video"
                    checked={newCandidate.video}
                    onChange={handleInputChange}
                  />
                  Has Video Introduction
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Add Candidate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <CommunicationModal
        isOpen={showEmailModal}
        onClose={() => {
          setShowEmailModal(false);
          setSelectedCandidate(null);
        }}
        candidate={selectedCandidate}
        type="email"
      />

      <CommunicationModal
        isOpen={showWhatsAppModal}
        onClose={() => {
          setShowWhatsAppModal(false);
          setSelectedCandidate(null);
        }}
        candidate={selectedCandidate}
        type="whatsapp"
      />
    </div>
  );
};

export default Candidates;
