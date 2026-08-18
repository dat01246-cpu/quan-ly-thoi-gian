import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import type { Task, TaskStatus } from '../types';
import './KanbanColumn.css';

interface Props {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onEditTask: (task: Task) => void;
}

const KanbanColumn: React.FC<Props> = ({ status, title, tasks, onEditTask }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <div className={`kanban-column ${isOver ? 'column-over' : ''}`}>
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>

      <div ref={setNodeRef} className="column-content">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onEdit={onEditTask} />
          ))}
        </SortableContext>
        
        {tasks.length === 0 && (
          <div className="empty-column-placeholder">
            Thả tác vụ vào đây
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
