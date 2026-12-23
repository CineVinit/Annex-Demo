import { useMemo, useState } from 'react';
import { ChevronDown, Mail, MessageCircle, Phone, Search } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { EnquiryForm } from '../components/EnquiryForm';
import { CampusMapSection } from '../components/CampusMapSection';
import { useSite } from '../context/SiteContext';
import { DISCLOSURE_DOCUMENTS, FAQS } from '../data/siteData';

export function AdmissionsPage() {
  const { profile } = useSite();

  const steps = [
    { step: '01', title: 'Enquiry', text: 'Submit an online enquiry or call the Admissions Desk to check seat availability.' },
    { step: '02', title: 'Campus Visit', text: 'Visit Daulatpur Chowk, NH-22 to inspect classrooms, labs, and transport routes.' },
    { step: '03', title: 'Document Verification', text: 'Provide standard school admission documents requested by the office.' },
    { step: '04', title: 'Confirmation', text: 'Complete registration per the signed session fee schedule issued at the office.' },
  ];

  const documents = [
    'Birth Certificate (copy)',
    'Recent passport-size photographs of student & parents',
    'Previous school Transfer Certificate (TC) & report card (where applicable)',
    'Student & parent identity/address proof as requested by the office',
  ];

  return (
    <div>
      <PageBanner
        kicker="Admissions"
        title="Joining Annex Global School"
        subtitle="Clear admission process without invented fees or deadlines—confirm exact session dates and circulars directly with the school office."
      />

      <section className="py-20 bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-display text-2xl font-medium text-navy mb-5">
                Admission process
              </h2>
              <ol className="space-y-4">
                {steps.map((s) => (
                  <li key={s.step} className="flex items-start gap-4">
                    <span className="font-mono text-xs text-gold font-medium mt-1 shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">{s.title}</p>
                      <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                        {s.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border border-rule rounded-xl p-6 bg-mist">
              <h3 className="font-display text-xl font-medium text-navy">
                Standard documents checklist
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                {documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-gold font-mono">
                      —
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 pt-4 border-t border-rule text-xs text-ink-muted">
                Eligibility, seat availability, exact session dates, and official class-wise
                fees are confirmed solely by the Admissions Desk ({profile.admissionsPhonePrimary}{' '}
                / {profile.admissionsPhoneSecondary}).
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm kind="Admission" />
          </div>
        </div>
      </section>
    </div>
  );
}

export function NewsPage() {
  const { news } = useSite();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'News' | 'Event'>('All');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return news.filter((item) => {
      const okType = typeFilter === 'All' || item.type === typeFilter;
      const okQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return okType && okQuery;
    });
  }, [news, query, typeFilter]);

  return (
    <div>
      <PageBanner
        kicker="News & Events"
        title="Announcements & school updates"
        subtitle="Search institutional news and seasonal event categories. Publish new updates live via the Admin Preview console."
      />

      <section className="py-16 lg:py-20 bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-rule">
            <div className="inline-flex items-center gap-1 p-1 bg-mist rounded-lg self-start">
              {(['All', 'News', 'Event'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-md cursor-pointer ${
                    typeFilter === t
                      ? 'bg-paper text-navy shadow-xs'
                      : 'text-ink-secondary hover:text-navy'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search news & events…"
                className="w-full pl-9 pr-3 py-2 text-sm border border-rule rounded-md bg-paper text-ink"
              />
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="py-12 text-center text-sm text-ink-secondary">
              No updates match your search.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
              {visible.map((item) => (
                <article
                  key={item.id}
                  className="border border-rule rounded-xl p-6 bg-paper flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-ink-muted">
                      <span className="font-semibold text-gold uppercase tracking-wider">
                        {item.type}
                      </span>
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span>{item.dateLabel}</span>
                    </p>
                    <h2 className="mt-2 font-display text-xl font-medium text-navy">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function NoticesPage() {
  const { notices, profile } = useSite();
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notices;
    return notices.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
    );
  }, [notices, query]);

  return (
    <div>
      <PageBanner
        kicker="Notices & Disclosures"
        title="Official circulars & CBSE compliance"
        subtitle={`Searchable notices alongside statutory disclosure records for Affiliation No. ${profile.affiliationNo}.`}
      />

      <section className="py-16 lg:py-20 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-rule">
            <h2 className="font-display text-2xl font-medium text-navy">
              School Notices
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notices…"
                className="w-full pl-9 pr-3 py-2 text-sm border border-rule rounded-md bg-paper text-ink"
              />
            </div>
          </div>

          <div className="divide-y divide-rule border-b border-rule">
            {visible.length === 0 ? (
              <p className="py-10 text-sm text-ink-secondary">
                No notices match your search query.
              </p>
            ) : (
              visible.map((notice) => (
                <article key={notice.id} className="py-6">
                  <p className="text-xs text-ink-muted">
                    <span className="font-semibold text-gold uppercase tracking-wider">
                      {notice.category}
                    </span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{notice.dateLabel}</span>
                    {notice.pinned && (
                      <>
                        <span aria-hidden="true" className="mx-2">·</span>
                        <span className="text-navy font-medium">Pinned</span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-navy">
                    {notice.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary max-w-3xl">
                    {notice.summary}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-mist">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h2 className="font-display text-2xl font-medium text-navy mb-6">
            CBSE Mandatory Public Disclosure Index
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DISCLOSURE_DOCUMENTS.map((doc) => (
              <div
                key={doc.code}
                className="bg-paper border border-rule rounded-xl p-5 flex items-start gap-4"
              >
                <span className="font-mono text-xs text-gold font-medium mt-0.5 shrink-0">
                  {doc.code}
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{doc.label}</p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {doc.group} · {doc.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  const { profile } = useSite();

  const desks = [
    { label: 'Admissions Desk', value: profile.admissionsPhonePrimary, secondary: profile.admissionsPhoneSecondary, type: 'tel' as const },
    { label: 'School Office', value: profile.officePhone, type: 'tel' as const },
    { label: "Principal's Office", value: profile.principalPhone, type: 'tel' as const },
    { label: 'Official CBSE Email', value: profile.cbseEmail, type: 'mailto' as const },
    { label: 'General Inquiries', value: profile.generalEmail, type: 'mailto' as const },
  ];

  return (
    <div>
      <PageBanner
        kicker="Contact Us"
        title="Visit or reach the Hajipur campus"
        subtitle={`${profile.address}, ${profile.cityLine}`}
      />

      <section className="py-20 bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-2xl font-medium text-navy">
                Direct campus desks
              </h2>
              <div className="divide-y divide-rule border-y border-rule">
                {desks.map((d) => (
                  <div key={d.label} className="py-4">
                    <p className="text-xs uppercase tracking-wider text-ink-muted font-medium">
                      {d.label}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm text-navy">
                      <a
                        href={`${d.type}:${d.value.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 hover:text-slate-blue"
                      >
                        {d.type === 'tel' ? (
                          <Phone className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                        ) : (
                          <Mail className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                        )}
                        <span>{d.value}</span>
                      </a>
                      {d.secondary && (
                        <a
                          href={`tel:${d.secondary.replace(/\s+/g, '')}`}
                          className="hover:text-slate-blue"
                        >
                          {d.secondary}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={`https://wa.me/${profile.whatsappDigits}?text=${encodeURIComponent(
                  'Hello Annex Global School Admissions Desk, I have an enquiry.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-light shrink-0" aria-hidden="true" />
                <span>WhatsApp Admissions Mobile</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm kind="Contact" />
            </div>
          </div>

          <CampusMapSection />
        </div>
      </section>
    </div>
  );
}

export function FaqsPage() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div>
      <PageBanner
        kicker="FAQs"
        title="Frequently asked questions"
        subtitle="Clear, verified answers for prospective and current families."
      />

      <section className="py-20 bg-paper">
        <div className="max-w-3xl mx-auto px-6 divide-y divide-rule border-y border-rule">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display text-lg font-medium text-navy">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function PrivacyPage() {
  const { profile } = useSite();

  return (
    <div>
      <PageBanner
        kicker="Legal"
        title="Privacy Policy"
        subtitle={`How information is handled on this website concept for ${profile.name} (${profile.domain}).`}
      />

      <section className="py-20 bg-paper">
        <div className="max-w-3xl mx-auto px-6 space-y-6 text-sm leading-relaxed text-ink-secondary">
          <p>
            <strong className="text-navy">1. Form submissions & local preview storage:</strong>{' '}
            Admission and contact enquiries submitted in this preview application are
            stored strictly in your own browser’s <span className="font-mono">localStorage</span>{' '}
            for demonstration purposes and are not transmitted to an external server.
          </p>
          <p>
            <strong className="text-navy">2. Student & parent portal data:</strong>{' '}
            No live student records, academic grades, or private authentication credentials
            are processed or exposed by this website. Production authentication should be
            configured through a secure server-side backend before public launch.
          </p>
          <p>
            <strong className="text-navy">3. Photographs & media rights:</strong>{' '}
            Only verified directory photographs are attributed and shown; remaining campus
            slots use neutral architectural placeholders awaiting licensed school-owned
            photography.
          </p>
          <p>
            <strong className="text-navy">4. Geolocation & maps:</strong>{' '}
            The campus map embeds OpenStreetMap tiles. Browser location permission is
            requested only when you explicitly click “Check distance” and is computed
            entirely in your browser.
          </p>
          <p>
            <strong className="text-navy">5. Official contact:</strong>{' '}
            For privacy or data enquiries, contact the school office at{' '}
            <span className="font-mono text-navy">{profile.officePhone}</span> or{' '}
            <span className="font-mono text-navy">{profile.cbseEmail}</span>.
          </p>
        </div>
      </section>
    </div>
  );
}
