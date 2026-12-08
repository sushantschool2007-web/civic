import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Layers, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ZoneMarker {
  name: string;
  ward: string;
  center: [number, number];
  radius: number;
  color: string;
  stroke: string;
  issues: number;
  tag: string;
}

const PANDHARPUR_PREVIEW_ZONES: ZoneMarker[] = [
  {
    name: 'Vitthal Mandir Road',
    ward: 'Ward 7',
    center: [17.6805, 75.3310],
    radius: 260,
    color: '#ef4444',
    stroke: '#b91c1c',
    issues: 34,
    tag: 'Critical (Red)',
  },
  {
    name: 'Bhima Ghat Area',
    ward: 'Ward 3',
    center: [17.6773, 75.3289],
    radius: 240,
    color: '#f97316',
    stroke: '#c2410c',
    issues: 28,
    tag: 'High (Orange)',
  },
  {
    name: 'Mallikarjun Chowk',
    ward: 'Ward 5',
    center: [17.6820, 75.3350],
    radius: 220,
    color: '#ef4444',
    stroke: '#b91c1c',
    issues: 41,
    tag: 'Critical (Red)',
  },
  {
    name: 'Solapur Highway Junction',
    ward: 'Ward 9',
    center: [17.6855, 75.3400],
    radius: 280,
    color: '#eab308',
    stroke: '#a16207',
    issues: 19,
    tag: 'Moderate (Yellow)',
  },
  {
    name: 'Padmavati Colony',
    ward: 'Ward 4',
    center: [17.6810, 75.3230],
    radius: 230,
    color: '#eab308',
    stroke: '#a16207',
    issues: 13,
    tag: 'Moderate (Yellow)',
  },
  {
    name: 'Sangameshwar Nagar',
    ward: 'Ward 11',
    center: [17.6750, 75.3370],
    radius: 210,
    color: '#22c55e',
    stroke: '#15803d',
    issues: 6,
    tag: 'Low (Green)',
  },
  {
    name: 'Kanhoba Nagar',
    ward: 'Ward 15',
    center: [17.6740, 75.3420],
    radius: 220,
    color: '#3b82f6',
    stroke: '#1d4ed8',
    issues: 2,
    tag: 'Clean (Blue)',
  },
];

export const HeroMapWidget: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const [satellite, setSatellite] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstance.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [17.6805, 75.3310],
      zoom: 14,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
    });

    const streetTiles = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    const tile = L.tileLayer(streetTiles, {
      maxZoom: 19,
    }).addTo(map);

    tileLayerRef.current = tile;
    mapInstance.current = map;

    // Add colored zones
    PANDHARPUR_PREVIEW_ZONES.forEach((zone) => {
      const circle = L.circle(zone.center, {
        radius: zone.radius,
        fillColor: zone.color,
        fillOpacity: 0.42,
        color: zone.stroke,
        weight: 2,
        opacity: 0.9,
      }).addTo(map);

      circle.bindTooltip(
        `<div style="font-family:system-ui;padding:2px 4px;font-size:11px;">
          <strong style="color:#0f172a;">${zone.name}</strong><br/>
          <span style="color:${zone.color};font-weight:700;">● ${zone.tag} &middot; ${zone.issues} issues</span>
        </div>`,
        { direction: 'top', sticky: true }
      );
    });

    // Add live issue pulse pins
    const pins: [number, number, string, string][] = [
      [17.6802, 75.3312, '#ef4444', 'Vitthal Mandir Rd - Pothole'],
      [17.6775, 75.3285, '#f97316', 'Bhima Ghat - Garbage dump'],
      [17.6822, 75.3348, '#ef4444', 'Mallikarjun Chowk - Water leak'],
      [17.6852, 75.3395, '#eab308', 'Solapur Hwy - Streetlight issue'],
    ];

    pins.forEach(([lat, lng, color, title]) => {
      const pin = L.circleMarker([lat, lng], {
        radius: 6,
        fillColor: color,
        fillOpacity: 0.95,
        color: '#ffffff',
        weight: 2,
      }).addTo(map);

      pin.bindTooltip(`<b>${title}</b>`, { direction: 'top' });
    });

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  const toggleLayer = () => {
    if (!mapInstance.current) return;
    const next = !satellite;
    setSatellite(next);

    if (tileLayerRef.current) {
      mapInstance.current.removeLayer(tileLayerRef.current);
    }

    const url = next
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

    const newLayer = L.tileLayer(url, { maxZoom: 19 }).addTo(mapInstance.current);
    tileLayerRef.current = newLayer;
  };

  const zoomIn = () => mapInstance.current?.zoomIn();
  const zoomOut = () => mapInstance.current?.zoomOut();

  return (
    <div className="relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden bg-slate-900 shadow-inner">
      {/* Map DOM target */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Map Quick Controls */}
      <div className="absolute top-16 right-4 z-[400] flex flex-col gap-1.5">
        <button
          onClick={toggleLayer}
          title="Toggle Satellite / Map"
          className="w-8 h-8 rounded-xl bg-white/95 backdrop-blur-md text-slate-700 hover:text-sky-600 shadow-md flex items-center justify-center transition-all border border-slate-200"
        >
          <Layers className="w-4 h-4" />
        </button>
        <button
          onClick={zoomIn}
          title="Zoom In"
          className="w-8 h-8 rounded-xl bg-white/95 backdrop-blur-md text-slate-700 hover:text-sky-600 shadow-md flex items-center justify-center transition-all border border-slate-200"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={zoomOut}
          title="Zoom Out"
          className="w-8 h-8 rounded-xl bg-white/95 backdrop-blur-md text-slate-700 hover:text-sky-600 shadow-md flex items-center justify-center transition-all border border-slate-200"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <Link
          to="/map"
          title="Open Fullscreen Map"
          className="w-8 h-8 rounded-xl bg-white/95 backdrop-blur-md text-slate-700 hover:text-emerald-600 shadow-md flex items-center justify-center transition-all border border-slate-200"
        >
          <Maximize2 className="w-4 h-4" />
        </Link>
      </div>

      {/* Mini zone legend pill on the map */}
      <div className="absolute top-16 left-4 z-[400] pointer-events-none bg-slate-900/85 backdrop-blur-md border border-slate-700/80 rounded-xl px-2.5 py-1.5 shadow-lg text-[10px] text-white flex items-center gap-2">
        <span className="font-bold text-slate-300">Pandharpur Zones:</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> Critical</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Mod</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Clean</span>
      </div>
    </div>
  );
};
