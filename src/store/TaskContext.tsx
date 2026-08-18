import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { Task } from '../types';
import { getTasks, saveTask as saveTaskToDb, deleteTask as deleteTaskFromDb } from '../services/db';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  addTask: (task: Task) => Promise<void>;
  updateTask: (task: Task) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
}

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (task: Task) => {
    await saveTaskToDb(task);
    setTasks(prev => [...prev, task]);
  };

  const updateTask = async (task: Task) => {
    await saveTaskToDb(task);
    setTasks(prev => prev.map(t => (t.id === task.id ? task : t)));
  };

  const removeTask = async (id: string) => {
    await deleteTaskFromDb(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, loading, addTask, updateTask, removeTask }}>
      {children}
    </TaskContext.Provider>
  );
};
