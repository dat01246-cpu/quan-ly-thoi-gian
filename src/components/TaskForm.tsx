import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import type { Task, Priority, SubTask } from '../types';
import './TaskForm.css';

interface Props {
  initialTask?: Task | null;
  onSave: (task: Task) => void;
  onClose: () => void;
  onDelete?: (id: string) => void;
}

const TaskForm: React.FC<Props> = ({ initialTask, onSave, onClose, onDelete }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [tagsInput, setTagsInput] = useState('');
  const [subTasks, setSubTasks] = useState<SubTask[]>([]);

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description || '');
      setPriority(initialTask.priority);
      setTagsInput(initialTask.tags?.join(', ') || '');
      setSubTasks(initialTask.subTasks || []);
    }
  }, [initialTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    const taskData: Task = {
      id: initialTask?.id || crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      status: initialTask?.status || 'todo',
      priority,
      tags,
      subTasks,
      pomodorosCompleted: initialTask?.pomodorosCompleted || 0,
      createdAt: initialTask?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSave(taskData);
  };

  const addSubTask = () => {
    setSubTasks([...subTasks, { id: crypto.randomUUID(), title: '', completed: false }]);
  };

  const updateSubTask = (id: string, newTitle: string) => {
    setSubTasks(subTasks.map(st => st.id === id ? { ...st, title: newTitle } : st));
  };

  const toggleSubTask = (id: string) => {
    setSubTasks(subTasks.map(st => st.id === id ? { ...st, completed: !st.completed } : st));
  };

  const removeSubTask = (id: string) => {
    setSubTasks(subTasks.filter(st => st.id !== id));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initialTask ? 'Chỉnh sửa tác vụ' : 'Thêm tác vụ mới'}</h2>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label>Tiêu đề</label>
            <input 
              type="text" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              placeholder="Bạn cần làm gì?"
              required 
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>Mô tả chi tiết</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)}
              placeholder="Thêm chi tiết..."
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mức độ ưu tiên</label>
              <select value={priority} onChange={e => setPriority(e.target.value as Priority)}>
                <option value="low">Thấp</option>
                <option value="medium">Trung bình</option>
                <option value="high">Cao</option>
                <option value="urgent">Khẩn cấp</option>
              </select>
            </div>
            <div className="form-group">
              <label>Gắn thẻ (cách nhau dấu phẩy)</label>
              <input 
                type="text" 
                value={tagsInput} 
                onChange={e => setTagsInput(e.target.value)} 
                placeholder="VD: feature, bug"
              />
            </div>
          </div>

          <div className="form-group subtasks-group">
            <div className="subtasks-header">
              <label>Tác vụ phụ (Sub-tasks)</label>
              <button type="button" className="btn-text" onClick={addSubTask}>
                <Plus size={16} /> Thêm
              </button>
            </div>
            
            <div className="subtasks-list">
              {subTasks.map(st => (
                <div key={st.id} className="subtask-item">
                  <input 
                    type="checkbox" 
                    checked={st.completed} 
                    onChange={() => toggleSubTask(st.id)} 
                  />
                  <input 
                    type="text" 
                    value={st.title} 
                    onChange={e => updateSubTask(st.id, e.target.value)}
                    placeholder="Tên tác vụ phụ"
                  />
                  <button type="button" className="icon-btn danger" onClick={() => removeSubTask(st.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            {initialTask && onDelete && (
              <button type="button" className="btn-danger" onClick={() => onDelete(initialTask.id)}>
                Xóa tác vụ
              </button>
            )}
            <div style={{ flex: 1 }}></div>
            <button type="button" className="btn-secondary" onClick={onClose}>Hủy</button>
            <button type="submit" className="btn-primary">Lưu tác vụ</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
