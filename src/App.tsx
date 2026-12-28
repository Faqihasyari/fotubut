import { useHistoryNav } from './hooks/useHistoryNav';
import { useBoothStore } from './store/useBoothStore';

export default function App() {
  useHistoryNav();
  const screen = useBoothStore((s) => s.screen);

  return <main id="fotubut-app" data-screen={screen} />;
}
