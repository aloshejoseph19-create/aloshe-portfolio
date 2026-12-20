import { AnimatePresence, MotionConfig } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PixelWorldLoader } from './components/PixelWorldLoader';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PixelWorldLoader />
        <AmbientBackdrop />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <AnimatedRoutes />
        </main>

        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
