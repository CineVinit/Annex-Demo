import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SchoolCrest } from './SchoolCrest';
import { useSite } from '../context/SiteContext';
import { OFFICIAL_DIRECTORY_NOTE, type PageId } from '../data/siteData';

const INSTITUTION_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'about', label: 'About the School' },
  { id: 'principal', label: "Principal's Message" },
  { id: 'vision', label: 'Vision & Mission' },
  { id: 'faculty', label: 'Faculty Structure' },
  { id: 'privacy', label: 'Privacy Policy' },
];

const CAMPUS_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'academics', label: 'Academics' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'campus-life', label: 'Campus Life' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'admissions', label: 'Admissions' },
];

const RESOURCE_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'news', label: 'News & Events' },
  { id: 'notices', label: 'Notices & Disclosures' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'admin', label: 'Admin Preview' },
];

export function SiteFooter() {
  const { navigate, profile } = useSite();

  return (
    <footer className="bg-navy text-slate-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-3 cursor-pointer"
            >
              <SchoolCrest light />
              <div className="text-left">
                <p className="font-display text-lg font-semibold text-white leading-tight">
                  {profile.name}
                </p>
                <p className="text-xs text-gold-light">
                  {profile.brandSubtitle}
                </p>
              </div>
            </button>

            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Co-educational CBSE secondary school (Affiliation No.{' '}
              <span className="font-mono text-white">{profile.affiliationNo}</span> ·
              School Code <span className="font-mono text-white">{profile.schoolCode}</span>
              ), managed by {profile.management} since {profile.established}.
            </p>

            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>{profile.address}, {profile.cityLine}</span>
              </p>
              <p className="flex items-center gap-2 font-mono">
                <Phone className="w-3.5 h-3.5 text-gold-light shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${profile.admissionsPhonePrimary.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {profile.admissionsPhonePrimary}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`tel:${profile.officePhone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {profile.officePhone}
                </a>
              </p>
              <p className="flex items-center gap-2 font-mono">
                <Mail className="w-3.5 h-3.5 text-gold-light shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${profile.cbseEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {profile.cbseEmail}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={`https://wa.me/${profile.whatsappDigits}?text=${encodeURIComponent(
                    'Hello Annex Global School Admissions Desk, I would like information about admissions.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gold-light hover:text-white underline underline-offset-4"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Admissions Desk</span>
                </a>
              </p>
            </div>
          </div>

          {/* Institution Column */}
          <div className="lg:col-span-2 lg:col-start-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-light mb-4">
              Institution
            </p>
            <ul className="space-y-2.5 text-sm">
              {INSTITUTION_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigate(item.id)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics & Campus */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-light mb-4">
              Campus
            </p>
            <ul className="space-y-2.5 text-sm">
              {CAMPUS_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigate(item.id)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-light mb-4">
              Updates & Portal
            </p>
            <ul className="space-y-2.5 text-sm">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigate(item.id)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={OFFICIAL_DIRECTORY_NOTE.portalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gold-light hover:text-white underline underline-offset-4 transition-colors text-xs"
                >
                  Existing Student / Parent Login (annexian.in)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {profile.name} ({profile.domain}). All rights
            reserved.
          </p>
          <p>
            Designed for authenticity · Verified disclosures only
          </p>
        </div>
      </div>
    </footer>
  );
}
