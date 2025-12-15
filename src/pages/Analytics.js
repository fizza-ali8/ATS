import React, { useMemo, useState } from 'react';
import { UsersIcon, CalendarIcon, AwardIcon, TrendingUpIcon } from '../components/Icons';
import './Analytics.css';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30days');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [showSourceModal, setShowSourceModal] = useState(false);
  const [selectedSource, setSelectedSource] = useState(null);
  const [showPipelineModal, setShowPipelineModal] = useState(false);
  const [showExportToast, setShowExportToast] = useState(false);

  // Mock data per time range to make filters feel “live”
  const datasetByRange = {
    '7days': {
      hiringMetrics: { totalApplicants: 180, interviews: 38, hired: 9, avgTimeToHire: 14 },
      sourceData: [
        { source: 'LinkedIn', applicants: 70, hired: 3, conversionRate: 4.3 },
        { source: 'WhatsApp', applicants: 45, hired: 2, conversionRate: 4.4 },
        { source: 'Walk-ins', applicants: 25, hired: 1, conversionRate: 4.0 },
        { source: 'Facebook', applicants: 18, hired: 0, conversionRate: 0 },
      ],
      locationData: [
        { location: 'Islamabad', applicants: 60, hired: 3 },
        { location: 'Lahore', applicants: 50, hired: 2 },
        { location: 'Karachi', applicants: 40, hired: 2 },
        { location: 'Hunza', applicants: 18, hired: 1 },
        { location: 'Swat', applicants: 12, hired: 1 },
      ],
      pipelineData: [
        { stage: 'Applied', count: 180, percentage: 100 },
        { stage: 'Screening', count: 72, percentage: 40 },
        { stage: 'Interview', count: 26, percentage: 14 },
        { stage: 'Final Interview', count: 12, percentage: 7 },
        { stage: 'Hired', count: 9, percentage: 5 },
      ],
    },
    '30days': {
      hiringMetrics: { totalApplicants: 1247, interviews: 145, hired: 48, avgTimeToHire: 12 },
      sourceData: [
        { source: 'LinkedIn', applicants: 560, hired: 22, conversionRate: 3.9 },
        { source: 'WhatsApp', applicants: 380, hired: 15, conversionRate: 3.9 },
        { source: 'Walk-ins', applicants: 180, hired: 8, conversionRate: 4.4 },
        { source: 'Facebook', applicants: 127, hired: 3, conversionRate: 2.4 },
      ],
      locationData: [
        { location: 'Islamabad', applicants: 420, hired: 18 },
        { location: 'Lahore', applicants: 380, hired: 15 },
        { location: 'Karachi', applicants: 250, hired: 10 },
        { location: 'Hunza', applicants: 120, hired: 3 },
        { location: 'Swat', applicants: 77, hired: 2 },
      ],
      pipelineData: [
        { stage: 'Applied', count: 342, percentage: 100 },
        { stage: 'Screening', count: 128, percentage: 37 },
        { stage: 'Interview', count: 45, percentage: 13 },
        { stage: 'Final Interview', count: 18, percentage: 5 },
        { stage: 'Hired', count: 18, percentage: 5 },
      ],
    },
    '90days': {
      hiringMetrics: { totalApplicants: 3210, interviews: 420, hired: 136, avgTimeToHire: 13 },
      sourceData: [
        { source: 'LinkedIn', applicants: 1380, hired: 55, conversionRate: 4.0 },
        { source: 'WhatsApp', applicants: 980, hired: 38, conversionRate: 3.9 },
        { source: 'Walk-ins', applicants: 480, hired: 22, conversionRate: 4.6 },
        { source: 'Facebook', applicants: 372, hired: 11, conversionRate: 3.0 },
      ],
      locationData: [
        { location: 'Islamabad', applicants: 980, hired: 44 },
        { location: 'Lahore', applicants: 920, hired: 40 },
        { location: 'Karachi', applicants: 710, hired: 32 },
        { location: 'Hunza', applicants: 310, hired: 10 },
        { location: 'Swat', applicants: 190, hired: 8 },
      ],
      pipelineData: [
        { stage: 'Applied', count: 980, percentage: 100 },
        { stage: 'Screening', count: 385, percentage: 39 },
        { stage: 'Interview', count: 142, percentage: 14 },
        { stage: 'Final Interview', count: 65, percentage: 7 },
        { stage: 'Hired', count: 48, percentage: 5 },
      ],
    },
    '1year': {
      hiringMetrics: { totalApplicants: 10020, interviews: 1330, hired: 420, avgTimeToHire: 14 },
      sourceData: [
        { source: 'LinkedIn', applicants: 4300, hired: 165, conversionRate: 3.8 },
        { source: 'WhatsApp', applicants: 3100, hired: 128, conversionRate: 4.1 },
        { source: 'Walk-ins', applicants: 1500, hired: 78, conversionRate: 5.2 },
        { source: 'Facebook', applicants: 1120, hired: 49, conversionRate: 4.3 },
      ],
      locationData: [
        { location: 'Islamabad', applicants: 3100, hired: 128 },
        { location: 'Lahore', applicants: 2950, hired: 120 },
        { location: 'Karachi', applicants: 2200, hired: 100 },
        { location: 'Hunza', applicants: 1100, hired: 40 },
        { location: 'Swat', applicants: 670, hired: 32 },
      ],
      pipelineData: [
        { stage: 'Applied', count: 3100, percentage: 100 },
        { stage: 'Screening', count: 1250, percentage: 40 },
        { stage: 'Interview', count: 480, percentage: 15 },
        { stage: 'Final Interview', count: 210, percentage: 7 },
        { stage: 'Hired', count: 150, percentage: 5 },
      ],
    },
  };

  const { hiringMetrics, sourceData, locationData, pipelineData } = useMemo(
    () => datasetByRange[timeRange],
    [timeRange]
  );

  const filteredLocations = useMemo(() => {
    if (selectedLocation === 'all') return locationData;
    return locationData.filter((l) => l.location === selectedLocation);
  }, [selectedLocation, locationData]);

  const demographicsData = {
    ageGroups: [
      { range: '18-25', count: 320 },
      { range: '26-35', count: 580 },
      { range: '36-45', count: 280 },
      { range: '45+', count: 67 },
    ],
    experience: [
      { range: '0-2 years', count: 420 },
      { range: '3-5 years', count: 510 },
      { range: '5+ years', count: 317 },
    ],
  };

  const handleExportCsv = (rows, filename) => {
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
    setShowExportToast(true);
    setTimeout(() => setShowExportToast(false), 1800);
  };

  const exportSources = () => {
    const rows = [['Source', 'Applicants', 'Hired', 'Conversion %'], ...sourceData.map(s => [s.source, s.applicants, s.hired, s.conversionRate])];
    handleExportCsv(rows, `sources-${timeRange}.csv`);
  };

  const exportPipeline = () => {
    const rows = [['Stage', 'Count', 'Percentage'], ...pipelineData.map(p => [p.stage, p.count, p.percentage])];
    handleExportCsv(rows, `pipeline-${timeRange}.csv`);
  };

  const pipelineStageToStage = pipelineData.map((item, idx) => {
    if (idx === 0) return { ...item, drop: 0 };
    const prev = pipelineData[idx - 1];
    const drop = prev.count ? Math.round(((prev.count - item.count) / prev.count) * 100) : 0;
    return { ...item, drop };
  });

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <h2>Analytics & Reports</h2>
          <p>Track hiring metrics and performance insights</p>
        </div>
        <div className="time-range-selector">
          <label>Time Range:</label>
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
            <option value="1year">Last year</option>
          </select>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon" style={{ background: '#E8E3D5' }}>
            <UsersIcon size={28} color="#2A1F15" />
          </div>
          <div className="metric-content">
            <div className="metric-value">{hiringMetrics.totalApplicants.toLocaleString()}</div>
            <div className="metric-label">Total Applicants</div>
            <div className="metric-change positive">Live for selected range</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ background: '#D4CDB8' }}>
            <CalendarIcon size={28} color="#2A1F15" />
          </div>
          <div className="metric-content">
            <div className="metric-value">{hiringMetrics.interviews}</div>
            <div className="metric-label">Interviews Conducted</div>
            <div className="metric-change positive">Range-filtered</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ background: '#E8E3D5' }}>
            <AwardIcon size={28} color="#2A1F15" />
          </div>
          <div className="metric-content">
            <div className="metric-value">{hiringMetrics.hired}</div>
            <div className="metric-label">Candidates Hired</div>
            <div className="metric-change positive">Range-filtered</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ background: '#D4CDB8' }}>
            <TrendingUpIcon size={28} color="#2A1F15" />
          </div>
          <div className="metric-content">
            <div className="metric-value">{hiringMetrics.avgTimeToHire}</div>
            <div className="metric-label">Avg. Time to Hire (days)</div>
            <div className="metric-change negative">Range-filtered</div>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="card-header">
            <h3>Hiring Sources Performance</h3>
            <div className="card-actions">
              <button className="chip" onClick={exportSources}>Export</button>
            </div>
          </div>
          <div className="source-performance">
            {sourceData.map((item, index) => (
              <div key={index} className="source-item">
                <div className="source-header">
                  <button className="source-name link-btn" onClick={() => { setSelectedSource(item); setShowSourceModal(true); }}>
                    {item.source}
                  </button>
                  <span className="source-rate">{item.conversionRate}% conversion</span>
                </div>
                <div className="source-stats">
                  <span>{item.applicants} applicants</span>
                  <span>{item.hired} hired</span>
                </div>
                <div className="source-bar">
                  <div 
                    className="source-fill" 
                    style={{ width: `${(item.hired / item.applicants) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-card">
          <div className="card-header">
            <h3>Pipeline Conversion</h3>
            <div className="card-actions">
              <button className="chip" onClick={exportPipeline}>Export</button>
            </div>
          </div>
          <div className="pipeline-conversion">
            {pipelineStageToStage.map((item, index) => (
              <div key={index} className="pipeline-item">
                <div className="pipeline-header">
                  <span className="pipeline-stage">{item.stage}</span>
                  <span className="pipeline-count">{item.count}</span>
                </div>
                <div className="pipeline-bar">
                  <div 
                    className="pipeline-fill" 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <div className="pipeline-percentage">
                  {item.percentage}% · {index === 0 ? 'Start' : `Drop-off ${item.drop}%`}
                </div>
                {index === pipelineStageToStage.length - 1 && (
                  <button className="link-btn subtle" onClick={() => setShowPipelineModal(true)}>
                    View stage details
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="card-header">
            <h3>Hiring by Location</h3>
            <div className="card-actions">
              <select
                className="chip-select"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                <option value="all">All locations</option>
                {locationData.map((l) => (
                  <option key={l.location} value={l.location}>{l.location}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="location-chart">
            {filteredLocations.map((item, index) => (
              <div key={index} className="location-item">
                <div className="location-header">
                  <span className="location-name">{item.location}</span>
                  <span className="location-hired">{item.hired} hired</span>
                </div>
                <div className="location-bar">
                  <div 
                    className="location-fill" 
                    style={{ width: `${(item.hired / Math.max(...locationData.map(l => l.hired))) * 100}%` }}
                  ></div>
                </div>
                <div className="location-applicants">{item.applicants} applicants</div>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-card">
          <h3>Applicant Demographics</h3>
          <div className="demographics-section">
            <div className="demographic-group">
              <h4>Age Groups</h4>
              {demographicsData.ageGroups.map((item, index) => (
                <div key={index} className="demographic-item">
                  <span className="demographic-label">{item.range}</span>
                  <div className="demographic-bar">
                    <div 
                      className="demographic-fill" 
                      style={{ width: `${(item.count / Math.max(...demographicsData.ageGroups.map(a => a.count))) * 100}%` }}
                    ></div>
                  </div>
                  <span className="demographic-count">{item.count}</span>
                </div>
              ))}
            </div>
            <div className="demographic-group">
              <h4>Experience Level</h4>
              {demographicsData.experience.map((item, index) => (
                <div key={index} className="demographic-item">
                  <span className="demographic-label">{item.range}</span>
                  <div className="demographic-bar">
                    <div 
                      className="demographic-fill" 
                      style={{ width: `${(item.count / Math.max(...demographicsData.experience.map(e => e.count))) * 100}%` }}
                    ></div>
                  </div>
                  <span className="demographic-count">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showSourceModal && selectedSource && (
        <div className="analytics-modal-overlay" onClick={() => setShowSourceModal(false)}>
          <div className="analytics-modal" onClick={(e) => e.stopPropagation()}>
            <div className="analytics-modal-header">
              <h3>{selectedSource.source} details</h3>
              <button className="modal-close" onClick={() => setShowSourceModal(false)}>×</button>
            </div>
            <div className="analytics-modal-body">
              <div className="modal-stat-line"><strong>Applicants:</strong> {selectedSource.applicants}</div>
              <div className="modal-stat-line"><strong>Hired:</strong> {selectedSource.hired}</div>
              <div className="modal-stat-line"><strong>Conversion:</strong> {selectedSource.conversionRate}%</div>
              <p className="muted-text">Use this to identify the most effective channels for your range.</p>
            </div>
          </div>
        </div>
      )}

      {showPipelineModal && (
        <div className="analytics-modal-overlay" onClick={() => setShowPipelineModal(false)}>
          <div className="analytics-modal" onClick={(e) => e.stopPropagation()}>
            <div className="analytics-modal-header">
              <h3>Pipeline stage details</h3>
              <button className="modal-close" onClick={() => setShowPipelineModal(false)}>×</button>
            </div>
            <div className="analytics-modal-body">
              {pipelineStageToStage.map((item, idx) => (
                <div key={item.stage} className="pipeline-detail-row">
                  <div className="pipeline-detail-stage">{item.stage}</div>
                  <div className="pipeline-detail-count">{item.count} candidates</div>
                  <div className="pipeline-detail-drop">{idx === 0 ? 'Start' : `Drop-off ${item.drop}%`}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showExportToast && (
        <div className="export-toast">Exported CSV for current view</div>
      )}
    </div>
  );
};

export default Analytics;

