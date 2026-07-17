import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { ThemeProvider } from './hooks/useTheme';
import Nav from './components/Nav';

// Lazy load routes for code splitting
const Home = lazy(() => import('./pages/Home'));
const CaseStudyView = lazy(() => import('./pages/CaseStudyView'));
const GuestbookPage = lazy(() => import('./pages/GuestbookPage'));

// A simple fallback component while chunks load
const PageLoader = () => (
  <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
    <span className="loading-spinner">Loading...</span>
  </div>
);

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Nav />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<CaseStudyView />} />
            <Route path="/guestbook" element={<GuestbookPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}
