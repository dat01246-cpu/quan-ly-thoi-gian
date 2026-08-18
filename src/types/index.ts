export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  projectId?: string;
  tags: string[];
  subTasks: SubTask[];
  dueDate?: string; // ISO String
  createdAt: string; // ISO String
  updatedAt: string; // ISO String
  pomodorosCompleted: number;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface TimeLog {
  id: string;
  taskId?: string;
  projectId?: string;
  durationSeconds: number;
  startTime: string; // ISO String
  endTime: string; // ISO String
  type: 'pomodoro' | 'manual';
}

export interface AppSettings {
  pomodoroWork: number; // minutes
  pomodoroShortBreak: number; // minutes
  pomodoroLongBreak: number; // minutes
  theme: 'light' | 'dark';
}
