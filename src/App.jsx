import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ReactEgitimi from './pages/ReactEgitimi';
import WordBox from './pages/WordBox';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="app-container">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <main className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
        {/* Header bar that holds just the hamburger button if sidebar is closed/mobile */}
        <header className="top-header" style={{
          height: '64px',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          borderBottom: '1px solid var(--border)',
          background: 'rgba(17, 24, 39, 0.8)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          {!sidebarOpen && (
            <button 
              onClick={toggleSidebar} 
              aria-label="Open sidebar"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                marginRight: '16px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
            >
              <Menu size={20} />
            </button>
          )}
          <h1 style={{ 
            fontSize: '16px', 
            fontWeight: '800', 
            letterSpacing: '-0.5px',
            color: 'var(--text)',
            margin: 0
          }}>
            Eğitim Portalı
          </h1>
        </header>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/react-egitimi" replace />} />
            <Route path="/react-egitimi" element={<ReactEgitimi />} />
            <Route path="/wordbox" element={<WordBox />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
