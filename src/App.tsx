import { SiteProvider, useSite } from './context/SiteContext';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  AcademicsPage,
  FacultyPage,
  PrincipalPage,
  VisionPage,
} from './pages/InstitutionPages';
import {
  CampusLifePage,
  FacilitiesPage,
  GalleryPage,
} from './pages/CampusAndMediaPages';
import {
  AdmissionsPage,
  ContactPage,
  FaqsPage,
  NewsPage,
  NoticesPage,
  PrivacyPage,
} from './pages/InfoAndAdmissionsPages';
import { AdminPage } from './pages/AdminPage';
import type { PageId } from './data/siteData';

function PageView({ page }: { page: PageId }) {
  switch (page) {
    case 'home':
      return <HomePage />;
    case 'about':
      return <AboutPage />;
    case 'principal':
      return <PrincipalPage />;
    case 'vision':
      return <VisionPage />;
    case 'academics':
      return <AcademicsPage />;
    case 'faculty':
      return <FacultyPage />;
    case 'admissions':
      return <AdmissionsPage />;
    case 'facilities':
      return <FacilitiesPage />;
    case 'campus-life':
      return <CampusLifePage />;
    case 'gallery':
      return <GalleryPage />;
    case 'news':
      return <NewsPage />;
    case 'notices':
      return <NoticesPage />;
    case 'contact':
      return <ContactPage />;
    case 'faqs':
      return <FaqsPage />;
    case 'privacy':
      return <PrivacyPage />;
    case 'admin':
      return <AdminPage />;
    default:
      return <HomePage />;
  }
}

function AppShell() {
  const { activePage } = useSite();

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-navy focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <PageView page={activePage} />
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <AppShell />
    </SiteProvider>
  );
}
