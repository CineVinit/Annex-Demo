import { useState } from 'react';
import { ExternalLink, LocateFixed, MapPin, Navigation } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { OFFICIAL_DIRECTORY_NOTE } from '../data/siteData';

const SCHOOL_LAT = 25.73071;
const SCHOOL_LNG = 85.24233;

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const earthKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return earthKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function CampusMapSection() {
  const { profile } = useSite();
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState('');

  const handleCheckDistance = () => {
    if (!('geolocation' in navigator)) {
      setGeoError('Browser geolocation is unavailable.');
      return;
    }
    setLocating(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setDistanceKm(
          haversineKm(pos.coords.latitude, pos.coords.longitude, SCHOOL_LAT, SCHOOL_LNG)
        );
        setLocating(false);
      },
      () => {
        setGeoError('Allow browser location access or open Google Maps directions directly.');
        setLocating(false);
      },
      { timeout: 8000 }
    );
  };

  return (
    <div className="border border-rule rounded-xl overflow-hidden bg-paper shadow-xs">
      <div className="px-5 sm:px-6 py-4 bg-mist border-b border-rule flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm">
          <MapPin className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
          <span className="font-semibold text-navy">Campus Location Map</span>
          <span className="text-ink-muted hidden sm:inline">·</span>
          <span className="font-mono text-xs text-ink-secondary tabular-nums hidden sm:inline">
            {profile.coordinates} · {profile.plusCode}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCheckDistance}
          disabled={locating}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy bg-paper hover:bg-mist-deep border border-rule rounded-md transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          <LocateFixed className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>{locating ? 'Locating…' : 'Check distance'}</span>
        </button>
      </div>

      <div className="h-[340px] sm:h-[400px] w-full bg-mist">
        <iframe
          title={`Campus location map for ${profile.name}, Hajipur`}
          src={OFFICIAL_DIRECTORY_NOTE.osmEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        />
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs text-ink-secondary space-y-1">
          <p className="font-medium text-navy">
            {profile.address}, {profile.cityLine}
          </p>
          {distanceKm !== null && (
            <p className="font-mono text-navy-soft tabular-nums">
              Approx. {distanceKm < 1 ? `${Math.round(distanceKm * 1000)} m` : `${distanceKm.toFixed(1)} km`} straight-line distance from your location
            </p>
          )}
          {geoError && <p className="text-red-700">{geoError}</p>}
          {distanceKm === null && !geoError && (
            <p className="text-ink-muted">
              Embedded via OpenStreetMap · Enable Google Maps in AI Studio settings for native Google Maps tiles.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={OFFICIAL_DIRECTORY_NOTE.osmDirectionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-navy border border-rule hover:bg-mist rounded-md transition-colors whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Route Map</span>
          </a>
          <a
            href={OFFICIAL_DIRECTORY_NOTE.mapsSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-navy hover:bg-navy-soft rounded-md transition-colors whitespace-nowrap"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
