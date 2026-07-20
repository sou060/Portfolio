import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import './App.css';
import { ThemeProvider } from './hooks/useTheme';
import Nav from './components/Nav';

// Lazy load routes for code splitting
const Home = lazy(() => import('./pages/Home'));
const CaseStudyView = lazy(() => import('./pages/CaseStudyView'));

// A simple fallback component while chunks load
const PageLoader = () => (
  <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
    <span className="loading-spinner">Loading...</span>
  </div>
);

// Page transition animation
const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
};

// Route wrapper with location for AnimatePresence
const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/projects/:slug" element={<PageTransition><CaseStudyView /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Nav />
        <Suspense fallback={<PageLoader />}>
          <AnimatedRoutes />
        </Suspense>
        <Analytics />
      </BrowserRouter>
    </ThemeProvider>
  );
}
