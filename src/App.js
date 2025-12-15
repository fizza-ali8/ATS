import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Pipeline from './pages/Pipeline';
import Candidates from './pages/Candidates';
import Jobs from './pages/Jobs';
import CandidatePortal from './pages/CandidatePortal';
import CandidateProfile from './pages/CandidateProfile';
import Admin from './pages/Admin';
import Analytics from './pages/Analytics';
import { LanguageProvider } from './contexts/LanguageContext';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="pipeline" element={<Pipeline />} />
            <Route path="candidates" element={<Candidates />} />
            <Route path="candidates/:id" element={<CandidateProfile />} />
            <Route path="jobs" element={<Jobs />} />
            <Route path="admin" element={<Admin />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="portal" element={<CandidatePortal />} />
          </Route>
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
