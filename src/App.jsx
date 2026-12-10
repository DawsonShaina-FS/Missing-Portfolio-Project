import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Components/Navbar';
import './App.css';
import Home from './pages/Home';
import Profile from './pages/Profile';
import EvidenceSearch from './pages/EvidenceSearch';
import CaseDetails from './pages/CaseDetails';
import About from './pages/About';
import Cases from './pages/Cases';
import InvestigationBoard from './pages/InvestigationBoard';

import Footer from './Components/Footer';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/evidence" element={<EvidenceSearch />} />
        <Route path="/case-details" element={<CaseDetails />} />
        <Route path="/investigation-board" element={<InvestigationBoard />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  );
}

export default App;