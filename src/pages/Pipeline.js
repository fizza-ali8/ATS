import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, BriefcaseIcon, VideoIcon, MailIcon, MessageSquareIcon, EyeIcon } from '../components/Icons';
import CommunicationModal from '../components/CommunicationModal';
import Toast from '../components/Toast';
import { useLanguage } from '../contexts/LanguageContext';
import '../components/ActionButtons.css';
import './Pipeline.css';

const Pipeline = () => {
  const { t } = useLanguage();
  const [draggedItem, setDraggedItem] = useState(null);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [toast, setToast] = useState(null);

  const stages = [
    { id: 'applied', label: t('applied', 'Applied'), color: '#5D4E37' },
    { id: 'screening', label: t('screening', 'Screening'), color: '#6B5B47' },
    { id: 'interview', label: t('interview', 'Interview'), color: '#8B7355' },
    { id: 'final', label: t('finalInterview', 'Final Interview'), color: '#A68B6F' },
    { id: 'hired', label: t('hired', 'Hired'), color: '#5D4E37' },
    { id: 'rejected', label: t('rejected', 'Rejected'), color: '#B74A4A' },
  ];

  const [candidates, setCandidates] = useState({
    applied: [
      { id: 1, name: 'Ahmed Khan', position: 'Tour Guide', location: 'Islamabad', experience: '3 years', video: true },
      { id: 2, name: 'Sara Ali', position: 'Field Coordinator', location: 'Lahore', experience: '2 years', video: false },
      { id: 3, name: 'Hassan Malik', position: 'Driver', location: 'Karachi', experience: '5 years', video: true },
    ],
    screening: [
      { id: 4, name: 'Fatima Sheikh', position: 'HR Manager', location: 'Islamabad', experience: '4 years', video: true },
      { id: 5, name: 'Ali Raza', position: 'Tour Guide', location: 'Hunza', experience: '2 years', video: false },
    ],
    interview: [
      { id: 6, name: 'Zainab Ahmed', position: 'Field Coordinator', location: 'Swat', experience: '3 years', video: true },
    ],
    final: [],
    hired: [
      { id: 7, name: 'Mohammad Hassan', position: 'Driver', location: 'Peshawar', experience: '6 years', video: true },
    ],
    rejected: [],
  });

  const handleDragStart = (e, candidate, stage) => {
    setDraggedItem({ candidate, stage });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetStage) => {
    e.preventDefault();
    if (draggedItem && draggedItem.stage !== targetStage) {
      const newCandidates = { ...candidates };
      newCandidates[draggedItem.stage] = newCandidates[draggedItem.stage].filter(
        (c) => c.id !== draggedItem.candidate.id
      );
      newCandidates[targetStage] = [...newCandidates[targetStage], draggedItem.candidate];
      setCandidates(newCandidates);
    }
    setDraggedItem(null);
  };

  const handleAddNote = (candidateId, candidateName) => {
    setSelectedCandidate({ id: candidateId, name: candidateName });
    setNoteText('');
    setShowNoteModal(true);
  };

  const handleSubmitNote = () => {
    if (noteText.trim()) {
      // In a real app, this would save to backend
      setToast({ message: `Note added for ${selectedCandidate.name}`, type: 'success' });
      setShowNoteModal(false);
      setNoteText('');
      setSelectedCandidate(null);
    }
  };

  const handleExport = () => {
    const csvContent = [
      ['Stage', 'Name', 'Position', 'Location', 'Experience'].join(','),
      ...Object.entries(candidates).flatMap(([stage, candidates]) =>
        candidates.map(c => [stage, c.name, c.position, c.location, c.experience].join(','))
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pipeline-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getFilteredCandidates = () => {
    let filtered = { ...candidates };
    
    if (filterStatus !== 'all') {
      Object.keys(filtered).forEach(stage => {
        if (stage !== filterStatus) {
          filtered[stage] = [];
        }
      });
    }
    
    if (filterLocation !== 'all') {
      Object.keys(filtered).forEach(stage => {
        filtered[stage] = filtered[stage].filter(c => c.location === filterLocation);
      });
    }
    
    return filtered;
  };

  const displayCandidates = filterStatus !== 'all' || filterLocation !== 'all' 
    ? getFilteredCandidates() 
    : candidates;

  return (
    <div className="pipeline-page">
      <div className="pipeline-header">
        <h2>{t('pipeline', 'Recruitment Pipeline')}</h2>
        <div className="pipeline-actions">
          <button className="btn-primary" onClick={() => setShowFilterModal(true)}>{t('filter', 'Filter')}</button>
          <button className="btn-secondary" onClick={handleExport}>{t('export', 'Export')}</button>
        </div>
      </div>

      <div className="pipeline-board">
        {stages.map((stage) => (
          <div
            key={stage.id}
            className="pipeline-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, stage.id)}
          >
            <div className="column-header" style={{ borderTopColor: stage.color }}>
              <div className="column-title">
                <span className="column-label">{stage.label}</span>
                <span className="column-count">{candidates[stage.id]?.length || 0}</span>
              </div>
            </div>
            <div className="column-content">
              {displayCandidates[stage.id]?.map((candidate) => (
                <div
                  key={candidate.id}
                  className="candidate-card"
                  draggable
                  onDragStart={(e) => handleDragStart(e, candidate, stage.id)}
                >
                  <div className="candidate-header">
                    <div className="candidate-avatar">
                      {candidate.name.charAt(0)}
                    </div>
                    <div className="candidate-info">
                      <div className="candidate-name">{candidate.name}</div>
                      <div className="candidate-position">{candidate.position}</div>
                    </div>
                  </div>
                  <div className="candidate-details">
                    <div className="detail-item">
                      <span className="detail-icon"><MapPinIcon size={14} /></span>
                      <span>{candidate.location}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon"><BriefcaseIcon size={14} /></span>
                      <span>{candidate.experience}</span>
                    </div>
                    {candidate.video && (
                      <div className="video-badge">
                        <VideoIcon size={14} /> Video
                      </div>
                    )}
                  </div>
                  <div className="action-buttons-group">
                    <Link 
                      to={`/candidates/${candidate.id}`}
                      className="action-view"
                      title="View Candidate"
                    >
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
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showFilterModal && (
        <div className="modal-overlay" onClick={() => setShowFilterModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Filter Pipeline</h3>
              <button className="modal-close" onClick={() => setShowFilterModal(false)}>×</button>
            </div>
            <div className="form-group">
              <label>Stage</label>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">All Stages</option>
                {stages.map(stage => (
                  <option key={stage.id} value={stage.id}>{stage.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Location</label>
              <select value={filterLocation} onChange={(e) => setFilterLocation(e.target.value)}>
                <option value="all">All Locations</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Hunza">Hunza</option>
                <option value="Swat">Swat</option>
                <option value="Peshawar">Peshawar</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => {
                setFilterStatus('all');
                setFilterLocation('all');
              }}>Clear Filters</button>
              <button className="btn-primary" onClick={() => setShowFilterModal(false)}>Apply</button>
            </div>
          </div>
        </div>
      )}

      {showNoteModal && selectedCandidate && (
        <div className="modal-overlay" onClick={() => {
          setShowNoteModal(false);
          setSelectedCandidate(null);
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Note for {selectedCandidate.name}</h3>
              <button className="modal-close" onClick={() => {
                setShowNoteModal(false);
                setSelectedCandidate(null);
              }}>×</button>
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
                setSelectedCandidate(null);
                setNoteText('');
              }}>Cancel</button>
              <button className="btn-primary" onClick={handleSubmitNote}>Save Note</button>
            </div>
          </div>
        </div>
      )}

      {showEmailModal && selectedCandidate && (
        <CommunicationModal
          isOpen={showEmailModal}
          onClose={() => {
            setShowEmailModal(false);
            setSelectedCandidate(null);
          }}
          recipient={selectedCandidate.email || 'candidate@email.com'}
          subjectPlaceholder="Subject for candidate"
          bodyPlaceholder="Type your message here..."
        />
      )}

      {showWhatsAppModal && selectedCandidate && (
        <div className="modal-overlay" onClick={() => {
          setShowWhatsAppModal(false);
          setSelectedCandidate(null);
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Send WhatsApp Message</h3>
              <button className="modal-close" onClick={() => {
                setShowWhatsAppModal(false);
                setSelectedCandidate(null);
              }}>×</button>
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                rows="6"
                placeholder="Type your WhatsApp message here..."
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid rgba(93, 78, 55, 0.2)', fontFamily: 'inherit' }}
              />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => {
                setShowWhatsAppModal(false);
                setSelectedCandidate(null);
              }}>Cancel</button>
              <button className="btn-primary" onClick={() => {
                setToast({ message: 'WhatsApp message sent!', type: 'success' });
                setShowWhatsAppModal(false);
                setSelectedCandidate(null);
              }}>Send</button>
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

export default Pipeline;
