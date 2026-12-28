import { AppShell } from './components/layout/AppShell';
import { useHistoryNav } from './hooks/useHistoryNav';
import { t } from './i18n/translations';
import { useBoothStore } from './store/useBoothStore';

export default function App() {
  useHistoryNav();
  const screen = useBoothStore((s) => s.screen);
  const locale = useBoothStore((s) => s.locale);

  return (
    <AppShell>
      <div
        data-screen={screen}
        className="flex flex-1 items-center justify-center p-6 text-sm text-[var(--ink-muted)]"
      >
        {t(locale, 'brand.name')}
      </div>
    </AppShell>
  );
}
