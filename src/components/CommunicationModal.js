import React, { useState } from 'react';
import { MailIcon, MessageSquareIcon, ShareIcon } from './Icons';
import './CommunicationModal.css';

const CommunicationModal = ({ isOpen, onClose, candidate, type = 'email', onSend, onCopy }) => {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');
  const [isBulk, setIsBulk] = useState(false);
  // const [selectedCandidates, setSelectedCandidates] = useState([]); // Reserved for bulk messaging feature

  const emailTemplates = [
    { id: 'interview', subject: 'Interview Invitation', body: 'Dear {name},\n\nWe are pleased to invite you for an interview for the position of {position}.\n\nDate: {date}\nTime: {time}\nLocation: {location}\n\nBest regards,\nHR Team' },
    { id: 'rejection', subject: 'Application Update', body: 'Dear {name},\n\nThank you for your interest in the {position} position. Unfortunately, we have decided to move forward with other candidates.\n\nBest regards,\nHR Team' },
    { id: 'offer', subject: 'Job Offer', body: 'Dear {name},\n\nWe are delighted to offer you the position of {position}.\n\nPlease let us know if you have any questions.\n\nBest regards,\nHR Team' },
    { id: 'custom', subject: '', body: '' },
  ];

  const whatsappTemplates = [
    { id: 'interview', message: 'Hello {name}, you have been shortlisted for an interview for {position}. Please confirm your availability.' },
    { id: 'reminder', message: 'Hi {name}, this is a reminder about your interview scheduled for {date} at {time}.' },
    { id: 'custom', message: '' },
  ];

  const handleTemplateChange = (templateId) => {
    setSelectedTemplate(templateId);
    const template = type === 'email' 
      ? emailTemplates.find(t => t.id === templateId)
      : whatsappTemplates.find(t => t.id === templateId);
    
    if (template && templateId !== 'custom') {
      if (type === 'email') {
        setSubject(template.subject.replace('{name}', candidate?.name || '').replace('{position}', candidate?.position || ''));
        setMessage(template.body.replace('{name}', candidate?.name || '').replace('{position}', candidate?.position || '').replace('{date}', '').replace('{time}', '').replace('{location}', ''));
      } else {
        setMessage(template.message.replace('{name}', candidate?.name || '').replace('{position}', candidate?.position || '').replace('{date}', '').replace('{time}', ''));
      }
    } else {
      setSubject('');
      setMessage('');
    }
  };

  const handleSend = () => {
    if (type === 'email') {
      onSend?.({
        channel: 'email',
        subject,
        message,
        bulk: isBulk,
        to: candidate?.email || candidate?.name,
      });
    } else if (type === 'whatsapp') {
      const phone = candidate?.phone || '1234567890';
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
      onSend?.({
        channel: 'whatsapp',
        phone,
        message,
      });
    }
    onClose();
  };

  const handleShareJob = (platform) => {
    const jobUrl = `${window.location.origin}/portal?job=1`;
    const jobTitle = 'Check out this job opportunity!';
    
    let shareUrl = '';
    switch(platform) {
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(jobUrl)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(jobUrl)}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(jobTitle + ' ' + jobUrl)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(jobTitle)}&url=${encodeURIComponent(jobUrl)}`;
        break;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
    onSend?.({ channel: platform, url: shareUrl });
  };

  if (!isOpen) return null;

  return (
    <div className="communication-modal-overlay" onClick={onClose}>
      <div className="communication-modal" onClick={(e) => e.stopPropagation()}>
        <div className="communication-modal-header">
          <h3>
            {type === 'email' && <MailIcon size={20} />}
            {type === 'whatsapp' && <MessageSquareIcon size={20} />}
            {type === 'share' && <ShareIcon size={20} />}
            {' '}
            {type === 'email' && 'Send Email'}
            {type === 'whatsapp' && 'Send WhatsApp Message'}
            {type === 'share' && 'Share Job Posting'}
          </h3>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>

        {type === 'share' ? (
          <div className="share-options">
            <h4>Share on Social Media</h4>
            <div className="share-buttons-grid">
              <button className="share-btn linkedin" onClick={() => handleShareJob('linkedin')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </button>
              <button className="share-btn facebook" onClick={() => handleShareJob('facebook')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
              <button className="share-btn whatsapp" onClick={() => handleShareJob('whatsapp')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp
              </button>
              <button className="share-btn twitter" onClick={() => handleShareJob('twitter')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
                Twitter
              </button>
            </div>
            <div className="copy-link-section">
              <h4>Or copy link</h4>
              <div className="copy-link-input">
                <input type="text" readOnly value={`${window.location.origin}/portal?job=1`} />
                <button onClick={() => {
                  const value = `${window.location.origin}/portal?job=1`;
                  navigator.clipboard.writeText(value);
                  onCopy?.(value);
                }}>Copy</button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {type === 'email' && (
              <div className="template-selector">
                <label>Email Template:</label>
                <select value={selectedTemplate} onChange={(e) => handleTemplateChange(e.target.value)}>
                  <option value="">Select Template</option>
                  {emailTemplates.map(t => (
                    <option key={t.id} value={t.id}>{t.subject || 'Custom'}</option>
                  ))}
                </select>
              </div>
            )}

            {type === 'whatsapp' && (
              <div className="template-selector">
                <label>WhatsApp Template:</label>
                <select value={selectedTemplate} onChange={(e) => handleTemplateChange(e.target.value)}>
                  <option value="">Select Template</option>
                  {whatsappTemplates.map(t => (
                    <option key={t.id} value={t.id}>{t.id === 'interview' ? 'Interview Invitation' : t.id === 'reminder' ? 'Reminder' : 'Custom'}</option>
                  ))}
                </select>
              </div>
            )}

            {type === 'email' && (
              <div className="form-field">
                <label>To:</label>
                <input type="text" value={candidate?.email || candidate?.name || ''} readOnly />
              </div>
            )}

            {type === 'email' && (
              <div className="form-field">
                <label>Subject:</label>
                <input 
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Email subject"
                />
              </div>
            )}

            <div className="form-field">
              <label>Message:</label>
              <textarea 
                rows="8"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={type === 'email' ? 'Email message...' : 'WhatsApp message...'}
              />
            </div>

            {type === 'email' && (
              <div className="form-field">
                <label>
                  <input 
                    type="checkbox" 
                    checked={isBulk}
                    onChange={(e) => setIsBulk(e.target.checked)}
                  />
                  Send to multiple candidates
                </label>
              </div>
            )}

            <div className="communication-modal-actions">
              <button className="btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn-primary" onClick={handleSend}>
                {type === 'email' ? 'Send Email' : 'Open WhatsApp'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CommunicationModal;

