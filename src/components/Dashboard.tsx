import React, { useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { CheckCircle, Clock, Target, Flame } from 'lucide-react';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'done').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const totalPomodoros = tasks.reduce((acc, t) => acc + (t.pomodorosCompleted || 0), 0);
    
    return { total, completed, inProgress, totalPomodoros };
  }, [tasks]);

  // Helper to get YYYY-MM-DD string safely in local time
  const getLocalDateString = (d: Date) => {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  // Calculate heatmap based on completed tasks
  const heatmapData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Create a map of date string (YYYY-MM-DD) to count
    const activityMap = new Map<string, number>();
    
    tasks.forEach(task => {
      if (task.status === 'done' && task.updatedAt) {
        const date = new Date(task.updatedAt);
        const dateString = getLocalDateString(date);
        activityMap.set(dateString, (activityMap.get(dateString) || 0) + 1);
      }
    });

    // Generate last 30 days
    return Array.from({ length: 30 }).map((_, i) => {
      const d = new Date(today.getTime() - (29 - i) * 24 * 60 * 60 * 1000);
      const dateStr = getLocalDateString(d);
      const displayDate = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
      const isToday = i === 29;
      
      return {
        date: dateStr,
        displayDate: isToday ? `Today (${displayDate})` : displayDate,
        count: activityMap.get(dateStr) || 0,
      };
    });
  }, [tasks]);

  // Bar chart data (pomodoros per priority)
  const priorityData = [
    { label: 'Low', count: tasks.filter(t => t.priority === 'low').length, color: 'var(--success)' },
    { label: 'Medium', count: tasks.filter(t => t.priority === 'medium').length, color: 'var(--warning)' },
    { label: 'High', count: tasks.filter(t => t.priority === 'high').length, color: 'var(--danger)' },
    { label: 'Urgent', count: tasks.filter(t => t.priority === 'urgent').length, color: '#ff0000' },
  ];
  const maxPriority = Math.max(...priorityData.map(d => d.count), 1);

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(0, 82, 204, 0.1)', color: 'var(--primary)' }}>
            <Target size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Tổng công việc</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(54, 179, 126, 0.1)', color: 'var(--success)' }}>
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.completed}</h3>
            <p>Đã hoàn thành</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(255, 171, 0, 0.1)', color: 'var(--warning)' }}>
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.inProgress}</h3>
            <p>Đang thực hiện</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(255, 86, 48, 0.1)', color: 'var(--danger)' }}>
            <Flame size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.totalPomodoros}</h3>
            <p>Phiên Pomodoro</p>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Phân bổ mức độ ưu tiên</h3>
          <div className="bar-chart">
            {priorityData.map(d => (
              <div key={d.label} className="bar-row">
                <span className="bar-label">{d.label}</span>
                <div className="bar-track">
                  <div 
                    className="bar-fill" 
                    style={{ width: `${(d.count / maxPriority) * 100}%`, backgroundColor: d.color }}
                  ></div>
                </div>
                <span className="bar-value">{d.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Bản đồ nhiệt (30 Ngày qua)</h3>
          <div className="heatmap-grid">
            {heatmapData.map((d, i) => (
              <div 
                key={i} 
                className="heatmap-cell" 
                title={`${d.count} tác vụ hoàn thành vào ${d.displayDate.replace('Today', 'Hôm nay')}`}
                style={{ 
                  backgroundColor: d.count === 0 ? 'var(--bg-tertiary)' : 
                                   d.count < 2 ? 'rgba(0, 82, 204, 0.3)' : 
                                   d.count < 4 ? 'rgba(0, 82, 204, 0.6)' : 
                                   'var(--primary)'
                }}
              ></div>
            ))}
          </div>
          <p className="heatmap-legend">Ít <span></span><span></span><span></span><span></span> Nhiều</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
