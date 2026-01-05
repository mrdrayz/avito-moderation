import { useEffect, useCallback } from 'react';

interface HotkeyConfig {
  key: string;
  callback: () => void;
  enabled?: boolean;
}

export const useHotkeys = (hotkeys: HotkeyConfig[]) => {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Игнорируем, если фокус в поле ввода
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      hotkeys.forEach(({ key, callback, enabled = true }) => {
        if (enabled && event.key.toLowerCase() === key.toLowerCase()) {
          event.preventDefault();
          callback();
        }
      });
    },
    [hotkeys]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};