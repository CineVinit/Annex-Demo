import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Upload, X } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { PhotoFrame } from '../components/PhotoFrame';
import { useSite } from '../context/SiteContext';
import { FACILITIES_LIST, type GalleryPhoto } from '../data/siteData';

export function FacilitiesPage() {
  const { gallery, uploadPhotoToSlot } = useSite();

  return (
    <div>
      <PageBanner
        kicker="Campus & Facilities"
        title="Infrastructure supporting learning and safety"
        subtitle="Verified facilities listed across official Annex Global School disclosures and portal pages. Unverified photography slots are clearly marked for school upload."
      />

      <section className="py-20 bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          {FACILITIES_LIST.map((facility) => {
            const photo = gallery.find((p) => p.id === facility.photoId) ?? gallery[0];
            return (
              <article
                key={facility.id}
                className="border border-rule rounded-xl p-6 bg-mist/40 flex flex-col gap-5"
              >
                <PhotoFrame
                  photo={photo}
                  aspectClass="aspect-[4/3]"
                  onUpload={uploadPhotoToSlot}
                />
                <div>
                  <h2 className="font-display text-2xl font-medium text-navy">
                    {facility.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {facility.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function CampusLifePage() {
  const { gallery, uploadPhotoToSlot, navigate } = useSite();
  const eventPhoto = gallery.find((p) => p.id === 'gal-event-real') ?? gallery[1];

  const areas = [
    {
      title: 'Cultural Programs & Celebrations',
      detail: 'Assemblies, annual celebrations, and award ceremonies documented across public school listings and event archives.',
    },
    {
      title: 'Sports & Athletics',
      detail: 'Campus provisions for cricket, badminton, football, athletics, and indoor games fostering teamwork and fitness.',
    },
    {
      title: 'Debates, Quizzes & Exhibitions',
      detail: 'Student participation activities alongside academic showcases and Vedic mathematics demonstrations.',
    },
  ];

  return (
    <div>
      <PageBanner
        kicker="Campus Life"
        title="Participation, character, and school community"
        subtitle="Students engage across sports, cultural programs, debates, quizzes, and academic exhibitions throughout the year."
      />

      <section className="py-20 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <PhotoFrame
              photo={eventPhoto}
              aspectClass="aspect-[4/3]"
              onUpload={uploadPhotoToSlot}
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            {areas.map((item) => (
              <div key={item.title} className="pb-6 border-b border-rule last:border-b-0">
                <h2 className="font-display text-2xl font-medium text-navy">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
            <button
              type="button"
              onClick={() => navigate('gallery')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md cursor-pointer"
            >
              Browse Full Gallery
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

const GALLERY_FILTERS: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Classrooms',
  'Events',
  'Campus',
  'Laboratories',
  'Library',
  'Sports',
];

export function GalleryPage() {
  const { gallery, uploadPhotoToSlot, addGalleryPhoto } = useSite();
  const [filter, setFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<GalleryPhoto['category']>('Campus');

  const filtered =
    filter === 'All' ? gallery : gallery.filter((item) => item.category === filter);

  const viewable = filtered.filter((item) => Boolean(item.src));

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + viewable.length) % viewable.length
    );
  }, [viewable.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % viewable.length));
  }, [viewable.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, showPrev, showNext]);

  const activePhoto = lightboxIdx !== null ? viewable[lightboxIdx] : null;

  return (
    <div>
      <PageBanner
        kicker="Official Gallery"
        title="Authentic photography & media archive"
        subtitle="Only verified photographs represent Annex Global School. Placeholder frames clearly indicate slots awaiting school-owned photography."
      />

      <section className="py-16 lg:py-20 bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-rule">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-mist rounded-lg"
              role="group"
              aria-label="Filter gallery by category"
            >
              {GALLERY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    filter === cat
                      ? 'bg-paper text-navy shadow-xs'
                      : 'text-ink-secondary hover:text-navy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="New photo title"
                className="px-3 py-1.5 text-xs border border-rule rounded-md bg-paper text-ink"
              />
              <select
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as GalleryPhoto['category'])
                }
                aria-label="New photo category"
                className="px-2.5 py-1.5 text-xs border border-rule rounded-md bg-paper text-ink cursor-pointer"
              >
                {GALLERY_FILTERS.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-navy hover:bg-navy-soft rounded-md cursor-pointer whitespace-nowrap">
                <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Add Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      addGalleryPhoto({
                        title: newTitle || file.name.replace(/\.[^.]+$/, ''),
                        category: newCategory,
                        caption: newTitle || 'Uploaded school photograph',
                        file,
                      });
                      setNewTitle('');
                    }
                    e.currentTarget.value = '';
                  }}
                />
              </label>
            </div>
          </div>

          <div className="pt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((photo) => {
              const viewIndex = viewable.findIndex((item) => item.id === photo.id);
              return (
                <div key={photo.id} className="break-inside-avoid">
                  <PhotoFrame
                    photo={photo}
                    aspectClass="aspect-[4/3]"
                    onUpload={uploadPhotoToSlot}
                    onClick={
                      viewIndex >= 0 ? () => setLightboxIdx(viewIndex) : undefined
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-xs flex items-center justify-center p-6 sm:px-16"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {viewable.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-3 text-center"
          >
            <img
              src={activePhoto.src!}
              alt={activePhoto.caption}
              className="max-h-[75vh] max-w-full rounded-lg object-contain border border-white/15"
            />
            <figcaption>
              <p className="text-sm font-medium text-white">
                {activePhoto.title}{' '}
                <span className="font-mono text-xs text-slate-400">
                  ({lightboxIdx + 1}/{viewable.length})
                </span>
              </p>
              <p className="text-xs text-slate-300 mt-1">
                {activePhoto.caption} · {activePhoto.attribution}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
