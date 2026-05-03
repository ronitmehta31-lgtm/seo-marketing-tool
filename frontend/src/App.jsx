import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import BacklinksPage from './pages/Backlinks.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <nav style={{ width: '250px', backgroundColor: '#1a1a1a', color: 'white', padding: '20px' }}>
          <h2>SEO Tool</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>Dashboard</Link></li>
            <li><Link to="/backlinks" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>Backlinks</Link></li>
            <li><Link to="/keywords" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>Keywords</Link></li>
            <li><Link to="/content" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>Content</Link></li>
            <li><Link to="/audit" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>Audit</Link></li>
            <li><Link to="/competitor" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>Competitor</Link></li>
            <li><Link to="/serp" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>SERP Tracking</Link></li>
          </ul>
        </nav>

        <main style={{ flex: 1, overflow: 'auto' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/backlinks" element={<BacklinksPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
