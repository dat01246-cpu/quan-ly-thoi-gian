import React from 'react';
import { LayoutDashboard, CheckSquare, Timer, Settings } from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">
          <Timer size={24} color="#fff" />
        </div>
        <h2>FocusApp</h2>
      </div>

      <nav className="sidebar-nav">
        <a href="#" className="nav-item active">
          <LayoutDashboard size={20} />
          <span>Tổng quan</span>
        </a>
        <a href="#" className="nav-item">
          <CheckSquare size={20} />
          <span>Công việc</span>
        </a>
        <a href="#" className="nav-item">
          <Clock size={20} />
          <span>Pomodoro</span>
        </a>
      </nav>

      <div className="sidebar-footer">
        <a href="#" className="nav-item">
          <Settings size={20} />
          <span>Cài đặt</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
