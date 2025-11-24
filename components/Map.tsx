'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useMemo } from 'react';

export type Venue = { id: string; name: string; category: string; lat: number; lng: number };

// Only run this in the browser
if (typeof window !== 'undefined') {
  // @ts-ignore
  delete (L as any).Icon.Default.prototype._getIconUrl;
  (L as any).Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  });
}

export default function Map({ venues }: { venues: Venue[] }) {
  const center = useMemo(() => ({ lat: 43.468, lng: -80.523 }), []);
  return (
    <div className="card overflow-hidden">
      <MapContainer center={center} zoom={13} style={{ width: '100%', height: 420 }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {venues.map((v) => (
          <Marker key={v.id} position={{ lat: v.lat, lng: v.lng }}>
            <Popup>
              <div className="text-sm">
                <div className="font-medium">{v.name}</div>
                <div className="text-gray-600">{v.category}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
