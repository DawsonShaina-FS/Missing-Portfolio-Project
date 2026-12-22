import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import './App.css';

// Load individual pages when users navigate to them.
const Home = lazy(() => import('./pages/Home'));
const Profile = lazy(() => import('./pages/Profile'));
const EvidenceSearch = lazy(() => import('./pages/EvidenceSearch'));
const CaseDetails = lazy(() => import('./pages/CaseDetails'));
const About = lazy(() => import('./pages/About'));
const Cases = lazy(() => import('./pages/Cases'));
const InvestigationBoard = lazy(() => import('./pages/InvestigationBoard'));

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Suspense fallback={
        <div className="page-loading">Loading...</div>
      }>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/case-details" element={<CaseDetails />} />
          <Route path="/case-details/:id" element={<CaseDetails />} />

          <Route path="/evidence" element={<EvidenceSearch />} />
          <Route path="/evidence/:id" element={<EvidenceSearch />} />

          <Route path="/investigation-board" element={<InvestigationBoard />} />
          <Route path="/investigation-board/:id" element={<InvestigationBoard />} />
        </Routes>
      </Suspense>

      <Footer />
    </BrowserRouter>
  );
}

export default App;