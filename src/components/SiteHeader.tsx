import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SchoolCrest } from './SchoolCrest';
import { useSite } from '../context/SiteContext';
import type { PageId } from '../data/siteData';

const PRIMARY_NAV: Array<{ id: PageId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'contact', label: 'Contact' },
];

const DRAWER_SECTIONS: Array<{ heading: string; items: Array<{ id: PageId; label: string }> }> = [
  {
    heading: 'Institution',
    items: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About the School' },
      { id: 'principal', label: "Principal's Message" },
      { id: 'vision', label: 'Vision & Mission' },
      { id: 'privacy', label: 'Privacy Policy' },
    ],
  },
  {
    heading: 'Learning & Campus',
    items: [
      { id: 'academics', label: 'Academics' },
      { id: 'faculty', label: 'Faculty' },
      { id: 'facilities', label: 'Campus & Facilities' },
      { id: 'campus-life', label: 'Campus Life' },
      { id: 'gallery', label: 'Gallery' },
    ],
  },
  {
    heading: 'Updates & Admissions',
    items: [
      { id: 'admissions', label: 'Admissions' },
      { id: 'news', label: 'News & Events' },
      { id: 'notices', label: 'Notices & Disclosures' },
      { id: 'faqs', label: 'FAQs' },
      { id: 'contact', label: 'Contact Us' },
    ],
  },
];

export function SiteHeader() {
  const { activePage, navigate, profile } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isOverlayHero = activePage === 'home' && !scrolled && !mobileOpen;

  const handleNav = (id: PageId) => {
    navigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isOverlayHero
          ? 'bg-navy text-white border-b border-white/10'
          : 'bg-paper/96 backdrop-blur-md text-navy border-b border-rule'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <SchoolCrest light={isOverlayHero} />
          <span
            className={`font-display text-lg lg:text-[19px] font-semibold tracking-tight ${
              isOverlayHero ? 'text-white' : 'text-navy'
            }`}
          >
            {profile.name}
          </span>
        </button>

        {/* Zone 2: 5 crisp single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium"
        >
          {PRIMARY_NAV.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors underline-offset-8 ${
                  isOverlayHero
                    ? active
                      ? 'text-gold-light underline decoration-gold-light'
                      : 'text-slate-200 hover:text-white hover:underline'
                    : active
                    ? 'text-navy underline decoration-gold'
                    : 'text-ink-secondary hover:text-navy hover:underline'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('admissions')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isOverlayHero
                ? 'bg-gold-light text-navy hover:bg-white'
                : 'bg-navy text-white hover:bg-navy-soft'
            }`}
          >
            Admission Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open all pages menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 -mr-2 rounded-md transition-colors cursor-pointer ${
              isOverlayHero
                ? 'text-white hover:bg-white/10'
                : 'text-navy hover:bg-mist'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full Responsive Menu Drawer (all 15 pages) */}
      {mobileOpen && (
        <div className="lg:hidden bg-paper text-ink border-t border-rule max-h-[82vh] overflow-y-auto px-6 py-6 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {DRAWER_SECTIONS.map((section) => (
              <div key={section.heading}>
                <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-2.5">
                  {section.heading}
                </p>
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNav(item.id)}
                        className={`w-full text-left py-2 text-sm cursor-pointer transition-colors ${
                          activePage === item.id
                            ? 'font-semibold text-navy'
                            : 'text-ink-secondary hover:text-navy'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleNav('admissions')}
            className="mt-6 w-full py-2.5 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md cursor-pointer"
          >
            Admission Enquiry
          </button>
        </div>
      )}
    </header>
  );
}
