import React, { useState } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors
} from '@dnd-kit/core';
import type { DragStartEvent, DragEndEvent, DragOverEvent } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import KanbanColumn from './KanbanColumn';
import TaskCard from './TaskCard';
import { useTasks } from '../hooks/useTasks';
import type { Task, TaskStatus } from '../types';
import './KanbanBoard.css';

interface KanbanBoardProps {
  onEditTask: (task: Task) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ onEditTask }) => {
  const { tasks, updateTask } = useTasks();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleEditTask = (task: Task) => {
    console.log("Edit task:", task.title);
    // TODO: Open edit modal
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find(t => t.id === active.id);
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Basic logic for updating status if dragging over a different column
    // Full implementation requires array reordering which can be complex
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Is it dropping over a column?
    if (overId === 'todo' || overId === 'in-progress' || overId === 'done') {
      const task = tasks.find(t => t.id === activeId);
      if (task && task.status !== overId) {
        updateTask({ ...task, status: overId as TaskStatus });
      }
    } else {
      // It might be dropping over another task. Find the task's column
      const overTask = tasks.find(t => t.id === overId);
      const activeTaskItem = tasks.find(t => t.id === activeId);
      if (overTask && activeTaskItem && activeTaskItem.status !== overTask.status) {
        updateTask({ ...activeTaskItem, status: overTask.status });
      }
    }
  };

  return (
    <div className="kanban-board-wrapper">
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          <KanbanColumn 
            title="Cần làm" 
            status="todo" 
            tasks={tasks.filter(t => t.status === 'todo')} 
            onEditTask={onEditTask} 
          />
          <KanbanColumn 
            title="Đang thực hiện" 
            status="in-progress" 
            tasks={tasks.filter(t => t.status === 'in-progress')} 
            onEditTask={onEditTask} 
          />
          <KanbanColumn 
            title="Đã xong" 
            status="done" 
            tasks={tasks.filter(t => t.status === 'done')} 
            onEditTask={onEditTask} 
          />
        </div>

        <DragOverlay>
          {activeTask ? <TaskCard task={activeTask} onEdit={() => {}} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default KanbanBoard;
