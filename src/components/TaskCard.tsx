import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Clock, CheckSquare } from 'lucide-react';
import type { Task } from '../types';
import './TaskCard.css';

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
}

const TaskCard: React.FC<Props> = ({ task, onEdit }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const completedSubTasks = task.subTasks?.filter((t) => t.completed).length || 0;
  const totalSubTasks = task.subTasks?.length || 0;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="task-card"
      onClick={() => onEdit(task)}
    >
      <div className="task-card-header">
        <span className={`priority-badge priority-${task.priority}`}>
          {task.priority}
        </span>
        {task.tags && task.tags.length > 0 && (
          <span className="tag-badge">{task.tags[0]}</span>
        )}
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      <div className="task-card-footer">
        {totalSubTasks > 0 && (
          <div className="footer-item">
            <CheckSquare size={14} />
            <span>{completedSubTasks}/{totalSubTasks}</span>
          </div>
        )}
        
        <div className="footer-item">
          <Clock size={14} />
          <span>{task.pomodorosCompleted} Pomo</span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
