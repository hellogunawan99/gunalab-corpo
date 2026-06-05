import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { PageShell } from './components/layout/PageShell';
import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { ServicesPage } from './pages/Services';
import { ProjectsPage } from './pages/Projects';
import { ProjectDetailPage } from './pages/ProjectDetail';
import { InsightsPage } from './pages/Insights';
import { InsightDetailPage } from './pages/InsightDetail';
import { ContactPage } from './pages/Contact';
import { NotFoundPage } from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <PageShell>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tentang" element={<AboutPage />} />
        <Route path="/layanan" element={<ServicesPage />} />
        <Route path="/proyek" element={<ProjectsPage />} />
        <Route path="/proyek/:slug" element={<ProjectDetailPage />} />
        <Route path="/insight" element={<InsightsPage />} />
        <Route path="/insight/:slug" element={<InsightDetailPage />} />
        <Route path="/kontak" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageShell>
  );
}
