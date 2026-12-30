import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { CameraSliderDetail } from './components/camera-slider-detail/CameraSliderDetail';
import { ProfilePage } from './pages/ProfilePage';
import { defaultProfile, profileList } from '@/config/profiles';

type NavState = { scrollToId?: string } | null;

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as NavState;

    if (!state?.scrollToId) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.state]);

  return null;
}

export default function App() {
  useEffect(() => {
    const block = (e: Event) => {
      if ((e.target as HTMLElement).closest('img, picture, video'))
        e.preventDefault();
    };

    document.addEventListener('contextmenu', block);
    document.addEventListener('dragstart', block);

    return () => {
      document.removeEventListener('contextmenu', block);
      document.removeEventListener('dragstart', block);
    };
  }, []);

  return (
    <Router>
      <div className="bg-bg min-h-screen">
        <Navbar />
        <ScrollToTop />

        <Routes>
          <Route
            path="/"
            element={<ProfilePage profile={defaultProfile} />}
          />

          {profileList.map((profile) => (
            <Route
              key={profile.id}
              path={profile.path}
              element={<ProfilePage profile={profile} />}
            />
          ))}

          <Route
            path="/projects/camera-slider"
            element={<CameraSliderDetail />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>

        <Footer />
        <PortfolioShowcase />
        <CookieConsent />
      </div>
    </Router>
  );
}
