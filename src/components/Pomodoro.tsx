import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import type { Task } from '../types';
import './Pomodoro.css';

type TimerMode = 'work' | 'shortBreak' | 'longBreak';

const Pomodoro: React.FC = () => {
  const { tasks, updateTask } = useTasks();
  
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');
  
  const timerRef = useRef<number | null>(null);

  const durations = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      playBeep();
      setIsActive(false);
      handleSessionComplete();
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      console.warn("AudioContext not supported or blocked");
    }
  };

  const handleSessionComplete = () => {
    if (mode === 'work' && selectedTaskId) {
      const task = tasks.find(t => t.id === selectedTaskId);
      if (task) {
        updateTask({
          ...task,
          pomodorosCompleted: (task.pomodorosCompleted || 0) + 1
        });
      }
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(durations[mode]);
  };

  const changeMode = (newMode: TimerMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(durations[newMode]);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pomodoro-container">
      <div className="pomodoro-card">
        
        <div className="mode-selector">
          <button className={`mode-btn ${mode === 'work' ? 'active' : ''}`} onClick={() => changeMode('work')}>Làm việc</button>
          <button className={`mode-btn ${mode === 'shortBreak' ? 'active' : ''}`} onClick={() => changeMode('shortBreak')}>Nghỉ ngắn</button>
          <button className={`mode-btn ${mode === 'longBreak' ? 'active' : ''}`} onClick={() => changeMode('longBreak')}>Nghỉ dài</button>
        </div>

        <div className="timer-display">
          {formatTime(timeLeft)}
        </div>

        <div className="timer-controls">
          <button className={`control-btn primary ${isActive ? 'active' : ''}`} onClick={toggleTimer}>
            {isActive ? <Pause size={24} /> : <Play size={24} />}
          </button>
          <button className="control-btn secondary" onClick={resetTimer}>
            <RotateCcw size={24} />
          </button>
        </div>

        <div className="task-selector">
          <label>Đang tập trung vào:</label>
          <select value={selectedTaskId} onChange={e => setSelectedTaskId(e.target.value)}>
            <option value="">(Chưa chọn tác vụ)</option>
            {tasks.filter(t => t.status !== 'done').map(task => (
              <option key={task.id} value={task.id}>{task.title}</option>
            ))}
          </select>
        </div>

        {selectedTaskId && mode === 'work' && (
          <div className="current-task-info">
            <CheckCircle size={16} color="var(--primary)" />
            <span>Thời gian sẽ được ghi nhận vào tác vụ này</span>
          </div>
        )}

      </div>
    </div>
  );
};

export default Pomodoro;
