import { ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PhotoFrame } from '../components/PhotoFrame';
import { CampusMapSection } from '../components/CampusMapSection';
import { FACILITIES_LIST, HIGHLIGHTS } from '../data/siteData';

export function HomePage() {
  const { navigate, profile, gallery, uploadPhotoToSlot, notices, news } = useSite();

  const heroPhoto = gallery.find((p) => p.id === 'gal-exterior-slot') ?? gallery[0];
  const classroomPhoto =
    gallery.find((p) => p.id === 'gal-classroom-real') ?? gallery[0];
  const eventPhoto = gallery.find((p) => p.id === 'gal-event-real') ?? gallery[1];

  const previewGallery = gallery.slice(0, 4);

  return (
    <div>
      {/* B. Hero Section — Midnight Navy International Editorial */}
      <section className="relative bg-navy text-white hero-grid-pattern overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 animate-rise">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                CBSE Affiliated · {profile.affiliationNo} · Est. {profile.established}
              </p>

              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[4rem] font-medium leading-[1.06] tracking-tight text-white headline-balance">
                Where potential becomes possibility.
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                Building knowledge, character and confidence for a brighter tomorrow at{' '}
                <strong className="text-white font-semibold">{profile.name}</strong>,
                Hajipur, Vaishali, Bihar.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-navy bg-gold-light hover:bg-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Our School</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('admissions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/25 hover:border-gold-light hover:text-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Admission Enquiry</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 animate-rise-delay">
              <PhotoFrame
                photo={heroPhoto}
                aspectClass="aspect-[4/3]"
                dark
                onUpload={uploadPhotoToSlot}
              />
            </div>
          </div>

          {/* Verified Key Figures Strip */}
          <div className="mt-16 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-medium text-white tabular-nums">
                {profile.campusArea}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                Campus Area
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-medium text-white tabular-nums">
                {profile.classroomCount}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                Classrooms Listed
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-medium text-white tabular-nums">
                44
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                Disclosed Faculty & Staff
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-medium text-white tabular-nums">
                {profile.teacherRatio}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                Teacher–Section Ratio
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Editorial Introduction */}
      <section className="py-20 lg:py-26 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Introduction
              </p>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-medium tracking-tight text-navy headline-balance">
                A grounded CBSE institution serving Hajipur since 2016
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                Managed by <strong className="text-navy font-medium">{profile.management}</strong>{' '}
                and situated along NH-22 at Daulatpur Chowk, {profile.name} provides
                co-educational secondary schooling (up to Class 10) rooted in discipline,
                structured academics, and digital classroom readiness.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Academic administration is led by Principal{' '}
                <strong className="text-navy font-medium">{profile.principalName}</strong>{' '}
                ({profile.principalQual}), supported by an experienced team of 21 Primary
                Teachers, 21 Trained Graduate Teachers, a Special Educator, and a Wellness
                Counsellor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-slate-blue underline underline-offset-8 decoration-gold cursor-pointer"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('principal')}
                  className="text-sm font-medium text-ink-secondary hover:text-navy underline underline-offset-8 cursor-pointer"
                >
                  Principal’s Profile
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhotoFrame
                photo={classroomPhoto}
                aspectClass="aspect-[4/3]"
                onUpload={uploadPhotoToSlot}
                onClick={() => navigate('gallery')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* D. School Highlights */}
      <section className="py-20 lg:py-24 bg-mist border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl pb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Institutional Highlights
            </p>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-medium tracking-tight text-navy headline-balance">
              Verified foundations across academics and campus care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.index}
                className="bg-paper border border-rule rounded-xl p-7 hover:shadow-sm transition-shadow duration-200"
              >
                <p className="font-mono text-xs text-gold font-medium tabular-nums">
                  {item.index}
                </p>
                <h3 className="mt-3 font-display text-xl font-medium text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Academics & F. Campus Facilities Preview */}
      <section className="py-20 lg:py-24 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-rule">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Academics & Facilities
              </p>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-medium tracking-tight text-navy headline-balance">
                Purpose-built spaces for CBSE secondary schooling
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => navigate('academics')}
                className="text-sm font-semibold text-navy hover:text-slate-blue underline underline-offset-8 decoration-gold cursor-pointer whitespace-nowrap"
              >
                Explore Academics
              </button>
              <button
                type="button"
                onClick={() => navigate('facilities')}
                className="text-sm font-medium text-ink-secondary hover:text-navy underline underline-offset-8 cursor-pointer whitespace-nowrap"
              >
                View All Facilities
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-12">
            {FACILITIES_LIST.map((fac) => {
              const photo = gallery.find((p) => p.id === fac.photoId) ?? gallery[0];
              return (
                <article key={fac.id} className="flex flex-col">
                  <PhotoFrame
                    photo={photo}
                    aspectClass="aspect-[4/3]"
                    showAttribution={false}
                    onUpload={uploadPhotoToSlot}
                    onClick={() => navigate('facilities')}
                  />
                  <h3 className="mt-4 font-display text-xl font-medium text-navy">
                    {fac.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {fac.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Campus Life Band (Midnight Navy Contrast) */}
      <section className="py-20 lg:py-24 bg-navy text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <PhotoFrame
                photo={eventPhoto}
                aspectClass="aspect-[4/3]"
                dark
                onUpload={uploadPhotoToSlot}
                onClick={() => navigate('campus-life')}
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                Campus Life
              </p>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-medium tracking-tight text-white headline-balance">
                Learning extends beyond the classroom walls
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Students take part in cultural celebrations, debates, quizzes, academic
                exhibitions, Vedic mathematics sessions, indoor games, and outdoor sports
                across the academic year.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('campus-life')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-navy bg-gold-light hover:bg-white rounded-md transition-colors cursor-pointer"
                >
                  <span>Discover Campus Life</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('gallery')}
                  className="text-sm font-medium text-slate-200 hover:text-white underline underline-offset-8 cursor-pointer"
                >
                  Open Full Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Gallery Teaser & I. News & Notices */}
      <section className="py-20 lg:py-24 bg-mist border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Official Gallery & Updates
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-navy">
                Latest notices and school media
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('notices')}
              className="text-sm font-semibold text-navy hover:text-slate-blue underline underline-offset-8 decoration-gold cursor-pointer self-start sm:self-auto"
            >
              View All Notices
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              {notices.slice(0, 3).map((notice) => (
                <article
                  key={notice.id}
                  className="bg-paper border border-rule rounded-xl p-6"
                >
                  <p className="text-xs text-ink-muted">
                    <span className="font-semibold text-gold uppercase tracking-wider">
                      {notice.category}
                    </span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{notice.dateLabel}</span>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-medium text-navy">
                    {notice.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {notice.summary}
                  </p>
                </article>
              ))}
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {previewGallery.map((photo) => (
                  <PhotoFrame
                    key={photo.id}
                    photo={photo}
                    aspectClass="aspect-[4/3]"
                    showAttribution={false}
                    onUpload={uploadPhotoToSlot}
                    onClick={() => navigate('gallery')}
                  />
                ))}
              </div>

              <div className="bg-paper border border-rule rounded-xl p-6">
                <p className="text-xs uppercase tracking-widest text-ink-muted">
                  Latest Update
                </p>
                <h3 className="mt-1.5 font-display text-lg font-medium text-navy">
                  {news[0]?.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {news[0]?.summary}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('news')}
                  className="mt-4 text-xs font-semibold text-navy hover:text-slate-blue underline underline-offset-4 cursor-pointer"
                >
                  Read News & Events
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* J. Admissions CTA + K. Verified Testimonials Notice */}
      <section className="py-20 lg:py-24 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Admissions
              </p>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-medium text-navy headline-balance">
                Simple, transparent admissions enquiry
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary max-w-2xl">
                Parents can submit an enquiry online, inspect statutory CBSE disclosures,
                and confirm exact seat availability, documents, and session fees directly
                with our Hajipur campus office.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('admissions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md transition-colors cursor-pointer"
                >
                  <span>Go to Admissions</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('faqs')}
                  className="px-5 py-3 text-sm font-medium text-navy border border-rule hover:bg-mist rounded-md transition-colors cursor-pointer"
                >
                  Read FAQs
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-mist border border-rule rounded-xl p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Community Voices
              </p>
              <h3 className="mt-2 font-display text-xl font-medium text-navy">
                Verified testimonials only
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                To preserve institutional trust, parent, student, and alumni testimonials
                will be published here only once verified and approved with written consent
                from families. No fabricated quotes or ratings are displayed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live School Location Map */}
      <section className="py-20 lg:py-24 bg-mist">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Visit Campus
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-navy">
              Find us on Hajipur–Muzaffarpur Road (NH-22)
            </h2>
          </div>
          <CampusMapSection />
        </div>
      </section>
    </div>
  );
}
