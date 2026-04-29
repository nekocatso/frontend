import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import { HeroSection } from './components/HeroSection';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { AnalysisPageNew } from './components/AnalysisPageNew';
import { ResultsPage } from './components/ResultsPage';
import { ProfilePage } from './components/ProfilePage';
import { MDTPage } from './components/MDTPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analysis" element={<AnalysisPageNew />} />
        <Route path="/mdt" element={<MDTPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </Router>
  );
}