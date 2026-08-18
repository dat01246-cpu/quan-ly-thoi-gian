import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KanbanBoard from './components/KanbanBoard';
import TaskForm from './components/TaskForm';
import Pomodoro from './components/Pomodoro';
import Dashboard from './components/Dashboard';
import { TaskProvider } from './store/TaskContext';
import { useTasks } from './hooks/useTasks';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Plus, Download, Upload } from 'lucide-react';
import type { Task } from './types';
import { useState, useRef } from 'react';
import './App.css';

// A wrapper to use useTasks hook
const AppContent = () => {
  const { tasks, addTask, updateTask, removeTask } = useTasks();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'board' | 'pomodoro'>('dashboard');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Hook up keyboard shortcuts
  useKeyboardShortcuts(
    () => {
      // 'N' for New Task
      if (!isFormOpen) {
        setEditingTask(null);
        setIsFormOpen(true);
      }
    },
    () => {
      // Space for Timer toggle (could be passed via context)
    },
    isFormOpen
  );

  const handleOpenNewTask = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleSaveTask = (task: Task) => {
    if (editingTask) {
      updateTask(task);
    } else {
      addTask(task);
    }
    setIsFormOpen(false);
  };

  const handleDeleteTask = (id: string) => {
    removeTask(id);
    setIsFormOpen(false);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `time-manager-export-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const importedTasks = JSON.parse(event.target?.result as string);
        if (Array.isArray(importedTasks)) {
          // Add them one by one (in real app, we'd clear first or merge smartly)
          for (const t of importedTasks) {
            await addTask(t);
          }
          alert("Nhập dữ liệu thành công!");
        }
      } catch (err) {
        alert("Nhập dữ liệu thất bại. File JSON không hợp lệ.");
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <h2>FocusApp</h2>
        </div>

        <nav className="sidebar-nav">
          <button className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentView('dashboard')}>
            <span>Tổng quan</span>
          </button>
          <button className={`nav-item ${currentView === 'board' ? 'active' : ''}`} onClick={() => setCurrentView('board')}>
            <span>Công việc</span>
          </button>
          <button className={`nav-item ${currentView === 'pomodoro' ? 'active' : ''}`} onClick={() => setCurrentView('pomodoro')}>
            <span>Pomodoro</span>
          </button>
        </nav>

        <div className="sidebar-footer" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button className="nav-item" onClick={handleExport} style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%' }}>
            <Download size={18} />
            <span>Xuất dữ liệu</span>
          </button>
          <button className="nav-item" onClick={() => fileInputRef.current?.click()} style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%' }}>
            <Upload size={18} />
            <span>Nhập dữ liệu</span>
          </button>
          <input type="file" accept=".json" style={{ display: 'none' }} ref={fileInputRef} onChange={handleImport} />
        </div>
      </div>
      
      <div className="main-content">
        <Header />
        
        <main className="content-area">
          {currentView === 'dashboard' ? (
            <>
              <div className="page-header" style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '28px', color: 'var(--text-primary)', margin: 0 }}>Tổng quan</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Thống kê năng suất làm việc của bạn</p>
              </div>
              <Dashboard />
            </>
          ) : currentView === 'board' ? (
            <>
              <div className="page-header" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h1 style={{ fontSize: '28px', color: 'var(--text-primary)', margin: 0 }}>Công việc</h1>
                  <p style={{ color: 'var(--text-secondary)' }}>Quản lý dự án và các tác vụ</p>
                </div>
                
                <button 
                  onClick={handleOpenNewTask}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    backgroundColor: 'var(--primary)', 
                    color: '#fff', 
                    padding: '10px 16px', 
                    borderRadius: '8px',
                    fontWeight: 600,
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <Plus size={18} />
                  Thêm tác vụ
                </button>
              </div>
              
              <KanbanBoard onEditTask={handleOpenEditTask} />
            </>
          ) : (
            <>
              <div className="page-header" style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '28px', color: 'var(--text-primary)', margin: 0 }}>Pomodoro</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Tập trung cao độ vào mục tiêu</p>
              </div>
              <Pomodoro />
            </>
          )}
        </main>
      </div>

      {isFormOpen && (
        <TaskForm 
          initialTask={editingTask}
          onSave={handleSaveTask}
          onClose={() => setIsFormOpen(false)}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

export default App;
