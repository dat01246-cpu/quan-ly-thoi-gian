import { useEffect } from 'react';

export const useKeyboardShortcuts = (
  onNewTask: () => void,
  onToggleTimer: () => void,
  disabled: boolean
) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (disabled) return;

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        onNewTask();
      }

      // We won't strictly map spacebar here for timer to avoid page scroll issues
      // But if requested, here is how we would:
      /*
      if (e.code === 'Space') {
        e.preventDefault();
        onToggleTimer();
      }
      */
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNewTask, onToggleTimer, disabled]);
};
