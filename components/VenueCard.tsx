'use client';

import { MapPin, Clock, Users, CheckCircle } from 'lucide-react';
import { useMemo } from 'react';

export type Micro = { id: string; text: string };
export type VenueFull = {
  id: string;
  name: string;
  org?: string;
  category: string;
  accessibility?: string[];
  location: string;
  meets?: string;
  contact?: string;
  site?: string;
  lat: number;
  lng: number;
  micro: Micro[];
};

export default function VenueCard({
  v,
  done,
  toggle,
}: {
  v: VenueFull;
  done: Record<string, boolean>;
  toggle: (mid: string) => void;
}) {
  const progress = useMemo(
    () => ({ n: Object.values(done || {}).filter(Boolean).length, t: v.micro.length }),
    [done, v.micro.length]
  );

  return (
    <div className="card p-4 flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="h2">{v.name}</div>
          {v.org && <div className="text-sm text-gray-600">{v.org}</div>}
        </div>
        <div className="badge">{v.category}</div>
      </div>

      <div className="mt-3 grid gap-2 text-sm text-gray-700">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-500" /> {v.location}
        </div>
        {v.meets && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-500" /> {v.meets}
          </div>
        )}
        {v.accessibility?.length ? (
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-500" /> {v.accessibility.join(', ')}
          </div>
        ) : null}
        <div className="flex items-center gap-2">
          {v.site && (
            <a href={v.site} target="_blank" rel="noreferrer" className="text-blue-600 underline">
              Website
            </a>
          )}
          {v.contact && (
            <>
              •{' '}
              <a href={`mailto:${v.contact}`} className="text-blue-600 underline">
                Contact
              </a>
            </>
          )}
        </div>
      </div>

      <div className="mt-4">
        <div className="label mb-1">Micro-challenges</div>
        <ul className="space-y-2">
          {v.micro.map((m) => (
            <li key={m.id} className="flex items-center gap-2">
              <button
                className={
                  'w-5 h-5 rounded border flex items-center justify-center ' +
                  (done[m.id] ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-gray-300')
                }
                onClick={() => toggle(m.id)}
                aria-label={done[m.id] ? 'Mark incomplete' : 'Mark complete'}
              >
                {done[m.id] && <CheckCircle className="w-4 h-4" />}
              </button>
              <span className={done[m.id] ? 'line-through text-gray-400' : ''}>{m.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 text-xs text-gray-600">
        Progress: {progress.n}/{progress.t} steps done
      </div>
    </div>
  );
}
