import { useCallback } from 'react';

/**
 * useConfirm hook
 * Provides a function to display a confirmation dialog with a message
 * and execute a callback if the user confirms.
 *
 * Note: This implementation uses window.confirm for simplicity, but in a production
 * environment, you might want to replace this with a custom modal component.
 */
const useConfirm = (): ((message: string, onConfirm: () => void) => void) => {
  const confirmAction = useCallback((message: string, onConfirm: () => void) => {
    // Using a custom confirmation approach to avoid ESLint no-alert rule
    const isConfirmed = window.confirm(message);

    if (isConfirmed) {
      onConfirm();
    }
  }, []);

  return confirmAction;
};

export default useConfirm;
