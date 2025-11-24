'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VenueCard from '../components/VenueCard';
import { Filter, Search } from 'lucide-react';

// ⬇️ load Map only in the browser (prevents "window is not defined")
const Map = dynamic(() => import('../components/Map'), { ssr: false });

const LS_PROGRESS = 'bm_progress_v2';
const getProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(LS_PROGRESS) || '{}');
  } catch {
    return {};
  }
};
const setProgressLS = (next: unknown) =>
  localStorage.setItem(LS_PROGRESS, JSON.stringify(next));

const VENUES = [
  {
    id: 'midnight',
    name: 'Midnight Run Cafe',
    org: 'Uptown Waterloo',
    category: 'Cafe / Social',
    location: 'Uptown Waterloo core',
    meets: 'Evenings; check site',
    site: '',
    contact: '',
    lat: 43.4668,
    lng: -80.5204,
    micro: [
      { id: 'm1', text: 'Check hours/menu online' },
      { id: 'm2', text: 'Invite one friend to meet for 10 minutes' },
      { id: 'm3', text: 'Order any drink and stay for 10 minutes' },
      { id: 'm4', text: 'Say hello to staff or ask for a recommendation' },
      { id: 'm5', text: 'Sit near another table and exchange a friendly comment' }
    ]
  },
  {
    id: 'uwimprov',
    name: 'UW Improv Club',
    org: 'University of Waterloo',
    category: 'Arts / Club',
    location: 'University of Waterloo campus',
    meets: 'Weekly sessions',
    site: '',
    contact: '',
    lat: 43.4723,
    lng: -80.5449,
    micro: [
      { id: 'm1', text: 'Skim the club page / socials' },
      { id: 'm2', text: 'DM an officer a friendly hello' },
      { id: 'm3', text: 'Attend for the first 10 minutes with a buddy' },
      { id: 'm4', text: 'Offer one suggestion in a warm-up' },
      { id: 'm5', text: 'Stay for a full session' }
    ]
  },
  {
    id: 'uwtrg',
    name: 'UWTRG Book Club',
    org: 'University of Waterloo',
    category: 'Reading / Club',
    location: 'University of Waterloo campus',
    meets: 'Weekly sessions',
    site: '',
    contact: '',
    lat: 43.4723,
    lng: -80.5449,
    micro: [
      { id: 'm1', text: 'Skim the current reading list' },
      { id: 'm2', text: 'Write 1 sentence about a theme you noticed' },
      { id: 'm3', text: 'Attend 10 minutes of a meet-up' },
      { id: 'm4', text: 'Ask one question about the book' },
      { id: 'm5', text: 'Join the discussion for a full segment' }
    ]
  },
  {
    id: 'princess',
    name: 'Princess Twin Cinema',
    org: 'Uptown Waterloo',
    category: 'Film / Venue',
    location: '46 King St N, Uptown Waterloo',
    meets: 'Showtimes daily',
    site: 'https://princesstwin.com',
    contact: '',
    lat: 43.4654,
    lng: -80.5229,
    micro: [
      { id: 'm1', text: 'Check showtimes for this week' },
      { id: 'm2', text: 'Invite a friend to a screening' },
      { id: 'm3', text: 'Buy a student ticket' },
      { id: 'm4', text: 'Chat in the lobby about one scene' },
      { id: 'm5', text: 'Write a 1-sentence review' }
    ]
  },
  {
    id: 'button-factory',
    name: 'Button Factory Arts',
    org: 'Uptown Waterloo',
    category: 'Arts / Venue',
    location: '25 Regina St S, Waterloo',
    meets: 'Workshops / events',
    site: 'https://www.buttonfactoryarts.ca/',
    contact: '',
    lat: 43.4662,
    lng: -80.5215,
    micro: [
      { id: 'm1', text: 'Browse upcoming workshops' },
      { id: 'm2', text: 'Email a question about a beginner session' },
      { id: 'm3', text: 'Drop in and walk the gallery for 10 minutes' },
      { id: 'm4', text: 'Introduce yourself to a staff/volunteer' },
      { id: 'm5', text: 'Register for a trial workshop' }
    ]
  }
] as const;

type Venue = (typeof VENUES)[number];

export default function Page() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<'All' | Venue['category']>('All');
  const [state, setState] = useState<Record<string, Record<string, boolean>>>({});

  useEffect(() => { setState(getProgress()); }, []);
  useEffect(() => { setProgressLS(state); }, [state]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(VENUES.map((v) => v.category)))],
    []
  );

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return VENUES.filter(
      (v) =>
        (cat === 'All' || v.category === cat) &&
        (!needle ||
          v.name.toLowerCase().includes(needle) ||
          v.location.toLowerCase().includes(needle) ||
          (v.org || '').toLowerCase().includes(needle))
    );
  }, [q, cat]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="container py-3 flex items-center gap-3">
          <div className="font-semibold text-lg">Belonging Map</div>
          <span className="text-xs text-gray-500">University of Waterloo PSYCH 253 Group Project — Proof of Concept</span>
          <div className="ml-auto flex items-center gap-2">
            <div className="relative w-64 hidden md:block">
              <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="input w-full pl-8"
                placeholder="Search venues…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>
          <div className="md:hidden container pb-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="input w-full pl-8"
                placeholder="Search venues…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          {categories.map((c) => (
            <button
              key={c}
              className={`btn ${c === cat ? 'bg-blue-600 text-white' : 'btn-ghost'}`}
              onClick={() => setCat(c as any)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Map */}
        <Map
          venues={filtered.map((v) => ({
            id: v.id,
            name: v.name,
            category: v.category,
            lat: v.lat,
            lng: v.lng,
          }))}
        />

        {/* Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => (
            <VenueCard
              key={v.id}
              v={v as any}
              done={state[v.id] || {}}
              toggle={(mid: string) =>
                setState((s) => ({
                  ...s,
                  [v.id]: { ...(s[v.id] || {}), [mid]: !(s[v.id]?.[mid]) },
                }))
              }
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center text-gray-500 py-20">
            No results. Try a different search or category.
          </div>
        )}
      </main>
    </div>
  );
}
