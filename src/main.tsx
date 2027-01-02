import { createRoot } from 'react-dom/client';
import App from './app/App.tsx';
import './styles/index.css';

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// A reload can retain the previous profile switch in the history entry.
// Drop only its scroll instructions before HashRouter reads them.
function resetReloadScroll() {
  const [navigation] = performance.getEntriesByType('navigation');
  if ((navigation as PerformanceNavigationTiming | undefined)?.type !== 'reload') return;

  const entry = window.history.state;
  if (entry?.usr?.scrollToId) {
    const usr = { ...entry.usr };
    delete usr.scrollToId;
    delete usr.instant;
    delete usr.sectionProgress;
    window.history.replaceState({ ...entry, usr }, '');
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

resetReloadScroll();

createRoot(document.getElementById('root')!).render(<App />);
