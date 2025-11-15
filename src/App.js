import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import Footer from './components/Layout/Footer';
import LiveChat from './components/UI/LiveChat';
import AccessibilityToolbar from './components/UI/AccessibilityToolbar';

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-white">
        <AccessibilityToolbar />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<div className="section-padding"><div className="container-custom"><h1>About Page - Coming Soon</h1></div></div>} />
          <Route path="/services" element={<div className="section-padding"><div className="container-custom"><h1>Services Page - Coming Soon</h1></div></div>} />
          <Route path="/doctors" element={<div className="section-padding"><div className="container-custom"><h1>Doctors Page - Coming Soon</h1></div></div>} />
          <Route path="/contact" element={<div className="section-padding"><div className="container-custom"><h1>Contact Page - Coming Soon</h1></div></div>} />
          <Route path="/book" element={<div className="section-padding"><div className="container-custom"><h1>Book Appointment - Coming Soon</h1></div></div>} />
        </Routes>
        <Footer />
        <LiveChat />
      </div>
    </Router>
  );
}

export default App;