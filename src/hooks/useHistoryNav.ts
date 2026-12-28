import { useEffect, useRef } from 'react';
import { useBoothStore, type Screen } from '../store/useBoothStore';

const VALID_SCREENS = new Set<Screen>([
  'home',
  'frames',
  'camera',
  'studio',
  'result',
]);

function isScreen(value: unknown): value is Screen {
  return typeof value === 'string' && VALID_SCREENS.has(value as Screen);
}

/**
 * Syncs Zustand `screen` state with browser history (Back button)
 * and guards against accidental tab close when photos exist in memory.
 */
export function useHistoryNav(): void {
  const screen = useBoothStore((s) => s.screen);
  const locale = useBoothStore((s) => s.locale);
  const hasPhotos = useBoothStore((s) => s.photos.some((p) => p !== null));
  const isPoppingRef = useRef(false);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const currentState = window.history.state as { screen?: unknown } | null;
    if (!currentState || !isScreen(currentState.screen)) {
      window.history.replaceState({ screen: useBoothStore.getState().screen }, '');
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as { screen?: unknown } | null;
      const targetScreen: Screen = isScreen(state?.screen)
        ? state.screen
        : 'home';

      isPoppingRef.current = true;
      const store = useBoothStore.getState();
      if (store.retakeSlot !== null && targetScreen !== 'camera') {
        store.setRetakeSlot(null);
      }
      store.setScreen(targetScreen);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }
    const currentState = window.history.state as { screen?: unknown } | null;
    if (currentState?.screen !== screen) {
      window.history.pushState({ screen }, '');
    }
  }, [screen]);

  useEffect(() => {
    if (!hasPhotos) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasPhotos]);
}
