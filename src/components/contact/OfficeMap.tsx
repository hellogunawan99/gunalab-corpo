import { MapPin, ExternalLink } from 'lucide-react';
import { company } from '../../data/company';
import { Card } from '../ui/Card';

export function OfficeMap() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="relative aspect-[16/9] w-full bg-ink-800">
        <iframe
          title="Lokasi kantor Gunalab di peta"
          src={company.mapEmbed}
          className="absolute inset-0 size-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
      </div>
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
            <MapPin className="size-4" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-medium text-mute-50">Gunalab HQ — Bali</p>
            <p className="text-xs text-mute-400">
              {company.coordinates.lat.toFixed(4)}°S, {company.coordinates.lng.toFixed(3)}°E
            </p>
          </div>
        </div>
        <a
          href={company.mapLink}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent-cyan hover:underline"
        >
          Buka di peta penuh
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </div>
    </Card>
  );
}
