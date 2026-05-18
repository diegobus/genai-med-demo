import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { LandingPage } from './pages/LandingPage';
import { DemoSelector } from './pages/DemoSelector';
import { Dashboard } from './pages/Dashboard';
import { ClaimIntakeDemoA } from './pages/ClaimIntakeDemoA';
import { ClaimIntakeDemoB } from './pages/ClaimIntakeDemoB';
import { OfficeManagerReview } from './pages/OfficeManagerReview';
import { ClaimReview } from './pages/ClaimReview';
import { Attestation } from './pages/Attestation';
import { SubmissionSuccess } from './pages/SubmissionSuccess';
import { ClaimsTracking } from './pages/ClaimsTracking';
import { Settings } from './pages/Settings';
import { Placeholder } from './pages/Placeholder';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/demo-selector" element={<DemoSelector />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/claim-intake/demo-a" element={<ClaimIntakeDemoA />} />
        <Route path="/claim-intake/demo-b" element={<ClaimIntakeDemoB />} />
        <Route path="/office-manager-review" element={<OfficeManagerReview />} />
        <Route path="/claim-review/:demo" element={<ClaimReview />} />
        <Route path="/attestation/:demo" element={<Attestation />} />
        <Route path="/submission-success/:demo" element={<SubmissionSuccess />} />
        <Route path="/claims" element={<ClaimsTracking />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/patients" element={<Placeholder title="Patients" description="Patient management features coming soon in the full product." />} />
        <Route path="/help" element={<Placeholder title="Help & Support" description="Documentation and support resources coming soon." />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}