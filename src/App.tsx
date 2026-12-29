import { AppShell } from './components/layout/AppShell';
import { InAppBanner } from './components/layout/InAppBanner';
import { CameraScreen } from './components/screens/CameraScreen';
import { FramePickerScreen } from './components/screens/FramePickerScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { ResultScreen } from './components/screens/ResultScreen';
import { StudioScreen } from './components/screens/StudioScreen';
import { useHistoryNav } from './hooks/useHistoryNav';
import { useInAppBrowser } from './hooks/useInAppBrowser';
import { useBoothStore } from './store/useBoothStore';

export default function App() {
  useHistoryNav();
  const screen = useBoothStore((s) => s.screen);
  const inApp = useInAppBrowser();

  const banner =
    screen === 'home' && inApp.visible ? (
      <InAppBanner onDismiss={inApp.dismiss} />
    ) : undefined;

  return (
    <AppShell banner={banner}>
      {screen === 'home' && <HomeScreen />}
      {screen === 'frames' && <FramePickerScreen />}
      {screen === 'camera' && <CameraScreen />}
      {screen === 'studio' && <StudioScreen />}
      {screen === 'result' && <ResultScreen />}
    </AppShell>
  );
}
