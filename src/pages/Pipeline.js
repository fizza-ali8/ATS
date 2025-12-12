import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPinIcon, BriefcaseIcon, VideoIcon } from '../components/Icons';
import './Pipeline.css';

const Pipeline = () => {
  const navigate = useNavigate();
  const [draggedItem, setDraggedItem] = useState(null);

  const stages = [
    { id: 'applied', label: 'Applied', color: '#6c757d' },
    { id: 'screening', label: 'Screening', color: '#ffc107' },
    { id: 'interview', label: 'Interview', color: '#17a2b8' },
    { id: 'final', label: 'Final Interview', color: '#007bff' },
    { id: 'hired', label: 'Hired', color: '#28a745' },
    { id: 'rejected', label: 'Rejected', color: '#dc3545' },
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
    const note = prompt(`Add a note for ${candidateName}:`);
    if (note && note.trim()) {
      alert(`Note added for ${candidateName}:\n"${note}"\n\nIn a real application, this would be saved to the database.`);
    }
  };

  return (
    <div className="pipeline-page">
      <div className="pipeline-header">
        <h2>Recruitment Pipeline</h2>
        <div className="pipeline-actions">
          <button className="btn-primary">Filter</button>
          <button className="btn-secondary">Export</button>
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
              {candidates[stage.id]?.map((candidate) => (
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
                  <div className="candidate-actions">
                    <button 
                      className="action-btn" 
                      onClick={() => navigate(`/candidates/${candidate.id}`)}
                    >
                      View
                    </button>
                    <button 
                      className="action-btn" 
                      onClick={() => handleAddNote(candidate.id, candidate.name)}
                    >
                      Notes
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pipeline;
