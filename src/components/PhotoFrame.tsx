import { useEffect, useState } from 'react';
import { Camera, ExternalLink, Upload } from 'lucide-react';
import type { GalleryPhoto } from '../data/siteData';

interface PhotoFrameProps {
  photo: GalleryPhoto;
  aspectClass?: string;
  dark?: boolean;
  showAttribution?: boolean;
  onUpload?: (slotId: string, file: File) => void;
  onClick?: () => void;
  className?: string;
}

export function PhotoFrame({
  photo,
  aspectClass = 'aspect-[4/3]',
  dark = false,
  showAttribution = true,
  onUpload,
  onClick,
  className = '',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [photo.src]);

  const hasImage = Boolean(photo.src) && !failed;

  if (hasImage) {
    return (
      <figure className={`flex flex-col ${className}`}>
        <div
          onClick={onClick}
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onKeyDown={
            onClick
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onClick();
                  }
                }
              : undefined
          }
          className={`relative overflow-hidden rounded-lg border ${
            dark ? 'border-white/15 bg-navy-mid' : 'border-rule bg-mist'
          } ${aspectClass} ${onClick ? 'cursor-pointer group' : ''}`}
        >
          <img
            src={photo.src!}
            alt={photo.caption || photo.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
        {showAttribution && (
          <figcaption
            className={`mt-2.5 text-xs leading-relaxed ${
              dark ? 'text-slate-300' : 'text-ink-muted'
            }`}
          >
            <span className={dark ? 'text-white font-medium' : 'text-ink font-medium'}>
              {photo.title}
            </span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>Actual school photo</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{photo.attribution}</span>
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative rounded-lg border ${
          dark
            ? 'border-gold-light/25 bg-navy-mid hero-grid-pattern text-slate-200'
            : 'border-rule bg-mist placeholder-grid text-ink'
        } ${aspectClass} flex flex-col items-center justify-center p-6 text-center`}
      >
        <div
          className={`w-11 h-11 rounded-full border flex items-center justify-center mb-3 ${
            dark
              ? 'border-gold-light/40 bg-navy text-gold-light'
              : 'border-gold/40 bg-paper text-gold'
          }`}
        >
          <Camera className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className={`font-display text-base sm:text-lg font-medium ${dark ? 'text-white' : 'text-ink'}`}>
          {photo.title}
        </p>
        <p className={`mt-1.5 text-xs max-w-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-ink-secondary'}`}>
          Awaiting licensed school-owned photograph
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {onUpload && (
            <label
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                dark
                  ? 'border-gold-light/40 text-gold-light hover:bg-gold-light/10'
                  : 'border-navy/20 text-navy hover:bg-navy hover:text-white'
              }`}
            >
              <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Upload Photo</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUpload(photo.id, file);
                  e.currentTarget.value = '';
                }}
              />
            </label>
          )}
          {photo.officialHint && (
            <a
              href={photo.officialHint}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1 text-xs underline underline-offset-4 whitespace-nowrap ${
                dark ? 'text-slate-300 hover:text-white' : 'text-ink-secondary hover:text-navy'
              }`}
            >
              <span>Official file</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      {showAttribution && (
        <figcaption
          className={`mt-2.5 text-xs ${
            dark ? 'text-slate-400' : 'text-ink-muted'
          }`}
        >
          {photo.attribution}
        </figcaption>
      )}
    </figure>
  );
}
