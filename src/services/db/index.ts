import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';
import type { Task, Project, TimeLog, AppSettings } from '../../types';

interface TimeManagerDB extends DBSchema {
  tasks: {
    key: string;
    value: Task;
    indexes: { 'by-status': string; 'by-project': string; 'by-date': string };
  };
  projects: {
    key: string;
    value: Project;
  };
  timeLogs: {
    key: string;
    value: TimeLog;
    indexes: { 'by-task': string; 'by-date': string };
  };
  settings: {
    key: string;
    value: AppSettings;
  };
}

const DB_NAME = 'time-manager-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<TimeManagerDB>> | null = null;

export const initDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<TimeManagerDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('tasks')) {
          const taskStore = db.createObjectStore('tasks', { keyPath: 'id' });
          taskStore.createIndex('by-status', 'status');
          taskStore.createIndex('by-project', 'projectId');
          taskStore.createIndex('by-date', 'createdAt');
        }
        if (!db.objectStoreNames.contains('projects')) {
          db.createObjectStore('projects', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('timeLogs')) {
          const logStore = db.createObjectStore('timeLogs', { keyPath: 'id' });
          logStore.createIndex('by-task', 'taskId');
          logStore.createIndex('by-date', 'startTime');
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'theme' }); // Using a default key for singleton settings
        }
      },
    });
  }
  return dbPromise;
};

// --- Task API ---
export const getTasks = async (): Promise<Task[]> => {
  const db = await initDB();
  return db.getAll('tasks');
};

export const saveTask = async (task: Task): Promise<string> => {
  const db = await initDB();
  return db.put('tasks', task);
};

export const deleteTask = async (id: string): Promise<void> => {
  const db = await initDB();
  return db.delete('tasks', id);
};

// Add more API methods as needed for projects and time logs
