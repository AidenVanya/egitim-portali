import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Presentation, X } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Code<span>Box</span></h2>
          <button className="close-btn" onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'} onClick={() => window.innerWidth < 768 && toggleSidebar()}>
            <Home size={20} />
            <span>Ana Sayfa</span>
          </NavLink>
          
          <div className="nav-section">Eğitimler</div>
          
          <NavLink to="/react-egitimi" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'} onClick={() => window.innerWidth < 768 && toggleSidebar()}>
            <Presentation size={20} />
            <span>React Eğitimi</span>
          </NavLink>
          
          <NavLink to="/wordbox" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'} onClick={() => window.innerWidth < 768 && toggleSidebar()}>
            <BookOpen size={20} />
            <span>WordBox (İngilizce)</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
