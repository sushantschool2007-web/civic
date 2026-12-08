import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Layers,
  ArrowRight,
  AlertTriangle,
  Maximize2,
  RefreshCw,
} from 'lucide-react';

interface ZoneItem {
  id: string;
  name: string;
  ward: string;
  center: [number, number];
  radius: number;
  category: 'critical' | 'high' | 'moderate' | 'low' | 'clean';
  issues: number;
  urgent: number;
  topIssue: string;
  fill: string;
  stroke: string;
}

const HOME_ZONES: ZoneItem[] = [
  {
    id: 'z1',
    name: 'Vitthal Mandir Road',
    ward: 'Ward 7',
    center: [17.6805, 75.3310],
    radius: 270,
    category: 'critical',
    issues: 34,
    urgent: 8,
    topIssue: 'Roads & Potholes',
    fill: '#ef4444',
    stroke: '#b91c1c',
  },
  {
    id: 'z2',
    name: 'Bhima Ghat Area',
    ward: 'Ward 3',
    center: [17.6773, 75.3289],
    radius: 250,
    category: 'high',
    issues: 28,
    urgent: 5,
    topIssue: 'Garbage & River Waste',
    fill: '#f97316',
    stroke: '#c2410c',
  },
  {
    id: 'z3',
    name: 'Mallikarjun Chowk',
    ward: 'Ward 5',
    center: [17.6820, 75.3350],
    radius: 230,
    category: 'critical',
    issues: 41,
    urgent: 11,
    topIssue: 'Water Pipeline Leaks',
    fill: '#ef4444',
    stroke: '#b91c1c',
  },
  {
    id: 'z4',
    name: 'Solapur Highway Junction',
    ward: 'Ward 9',
    center: [17.6855, 75.3400],
    radius: 290,
    category: 'moderate',
    issues: 19,
    urgent: 2,
    topIssue: 'Streetlight Outages',
    fill: '#eab308',
    stroke: '#a16207',
  },
  {
    id: 'z5',
    name: 'Wakhare Colony',
    ward: 'Ward 6',
    center: [17.6840, 75.3275],
    radius: 240,
    category: 'high',
    issues: 22,
    urgent: 4,
    topIssue: 'Drainage & Sewage',
    fill: '#f97316',
    stroke: '#c2410c',
  },
  {
    id: 'z6',
    name: 'Padmavati Colony',
    ward: 'Ward 4',
    center: [17.6810, 75.3230],
    radius: 230,
    category: 'moderate',
    issues: 13,
    urgent: 2,
    topIssue: 'Waste Bins Overflow',
    fill: '#eab308',
    stroke: '#a16207',
  },
  {
    id: 'z7',
    name: 'Sangameshwar Nagar',
    ward: 'Ward 11',
    center: [17.6750, 75.3370],
    radius: 210,
    category: 'low',
    issues: 6,
    urgent: 0,
    topIssue: 'Low Water Pressure',
    fill: '#22c55e',
    stroke: '#15803d',
  },
  {
    id: 'z8',
    name: 'Kanhoba Nagar',
    ward: 'Ward 15',
    center: [17.6740, 75.3420],
    radius: 220,
    category: 'clean',
    issues: 2,
    urgent: 0,
    topIssue: 'All Clear',
    fill: '#3b82f6',
    stroke: '#1d4ed8',
  },
];

export const HomeZoneMapSection: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const circlesRef = useRef<Map<string, L.Circle>>(new Map());
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedZone, setSelectedZone] = useState<ZoneItem | null>(HOME_ZONES[0]);
  const [satelliteView, setSatelliteView] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    const map = L.map(mapContainer.current, {
      center: [17.6805, 75.3310],
      zoom: 14,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    const streetUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    const tile = L.tileLayer(streetUrl, {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    }).addTo(map);

    tileLayerRef.current = tile;
    mapInstance.current = map;

    // Draw circles
    HOME_ZONES.forEach((zone) => {
      const circle = L.circle(zone.center, {
        radius: zone.radius,
        fillColor: zone.fill,
        fillOpacity: 0.38,
        color: zone.stroke,
        weight: 2.5,
        opacity: 0.85,
      }).addTo(map);

      circle.bindTooltip(
        `<div style="font-family:system-ui;padding:3px;font-size:12px;font-weight:700;">
          ${zone.name} (${zone.ward})<br/>
          <span style="color:${zone.fill}">● ${zone.issues} complaints &middot; ${zone.category.toUpperCase()}</span>
        </div>`,
        { direction: 'top', sticky: true }
      );

      circle.on('click', () => {
        setSelectedZone(zone);
        map.panTo(zone.center);
      });

      circlesRef.current.set(zone.id, circle);
    });

    // Sample pins
    const pins: [number, number, string, string][] = [
      [17.6805, 75.3310, '#ef4444', 'Vitthal Mandir Rd — Broken Paver Blocks'],
      [17.6773, 75.3289, '#f97316', 'Bhima Ghat — Riverbank Waste Dumping'],
      [17.6820, 75.3350, '#ef4444', 'Mallikarjun Chowk — Main Pipeline Burst'],
      [17.6855, 75.3400, '#eab308', 'Solapur Hwy — Dark Underpass'],
    ];

    pins.forEach(([lat, lng, color, text]) => {
      const marker = L.circleMarker([lat, lng], {
        radius: 6,
        fillColor: color,
        fillOpacity: 1,
        color: '#ffffff',
        weight: 2,
      }).addTo(map);
      marker.bindTooltip(`<b>${text}</b>`, { direction: 'top' });
    });

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  // Filter effect
  useEffect(() => {
    if (!mapInstance.current) return;
    HOME_ZONES.forEach((z) => {
      const circle = circlesRef.current.get(z.id);
      if (!circle) return;
      if (activeCategory === 'all' || z.category === activeCategory) {
        circle.setStyle({ fillOpacity: 0.45, opacity: 0.9 });
      } else {
        circle.setStyle({ fillOpacity: 0.05, opacity: 0.15 });
      }
    });
  }, [activeCategory]);

  const toggleSatellite = () => {
    if (!mapInstance.current) return;
    const next = !satelliteView;
    setSatelliteView(next);

    if (tileLayerRef.current) {
      mapInstance.current.removeLayer(tileLayerRef.current);
    }

    const url = next
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

    const newLayer = L.tileLayer(url, { maxZoom: 19 }).addTo(mapInstance.current);
    tileLayerRef.current = newLayer;
  };

  const resetView = () => {
    mapInstance.current?.setView([17.6805, 75.3310], 14);
    setSelectedZone(HOME_ZONES[0]);
    setActiveCategory('all');
  };

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      {/* Background glow effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              Live City GIS & Density Heatmap
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Pandharpur Ward Issue & Pollution Zones
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Explore municipal problem density mapped in real time. Red and orange circles denote critical complaint clusters, yellow indicates moderate activity, and green/blue represent clean zones.
            </p>
          </div>

          <Link
            to="/map"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white font-bold text-sm shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 shrink-0"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Open Fullscreen Map</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter Pills Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/80 border border-slate-700 rounded-2xl p-2.5 mb-6 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold px-2">Zone Filter:</span>
            {[
              { id: 'all', label: 'All Zones', color: 'bg-slate-700 text-white' },
              { id: 'critical', label: 'Critical (Red)', color: 'bg-red-500/20 text-red-300 border-red-500/40' },
              { id: 'high', label: 'High (Orange)', color: 'bg-orange-500/20 text-orange-300 border-orange-500/40' },
              { id: 'moderate', label: 'Moderate (Yellow)', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
              { id: 'low', label: 'Low (Green)', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
              { id: 'clean', label: 'Clean (Blue)', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40' },
            ].map(({ id, label, color }) => (
              <button
                key={id}
                onClick={() => setActiveCategory(id)}
                className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-all border ${
                  activeCategory === id
                    ? 'ring-2 ring-sky-400 shadow-md ' + color
                    : 'bg-slate-800/70 text-slate-400 border-transparent hover:text-white hover:bg-slate-700/60'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleSatellite}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${
                satelliteView
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {satelliteView ? 'Satellite On' : 'Streets'}
            </button>
            <button
              onClick={resetView}
              className="text-xs px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1 transition-all"
              title="Reset View"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Map + Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map canvas container */}
          <div className="lg:col-span-2 relative h-[480px] rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950">
            <div ref={mapContainer} className="w-full h-full" />

            {/* Floating on-map legend */}
            <div className="absolute bottom-4 left-4 z-[400] bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-xl p-3 shadow-xl max-w-xs pointer-events-none">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Pandharpur Density Legend
              </p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
                <div className="flex items-center gap-2 text-red-400 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
                  Red (30+ issues)
                </div>
                <div className="flex items-center gap-2 text-orange-400 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
                  Orange (20–29)
                </div>
                <div className="flex items-center gap-2 text-amber-300 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
                  Yellow (10–19)
                </div>
                <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                  Green (4–9)
                </div>
                <div className="flex items-center gap-2 text-blue-400 font-semibold col-span-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
                  Blue (Clean / All Resolved)
                </div>
              </div>
            </div>
          </div>

          {/* Selected Zone Detail Card */}
          <div className="lg:col-span-1 flex flex-col justify-between bg-slate-800/90 border border-slate-700 rounded-3xl p-6 shadow-2xl backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Zone Inspector
                </span>
                {selectedZone && (
                  <span
                    className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border"
                    style={{
                      backgroundColor: selectedZone.fill + '25',
                      borderColor: selectedZone.stroke,
                      color: selectedZone.fill,
                    }}
                  >
                    {selectedZone.category} zone
                  </span>
                )}
              </div>

              {selectedZone ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-black text-white">{selectedZone.name}</h3>
                    <p className="text-sm font-semibold text-sky-400">{selectedZone.ward} &middot; Pandharpur</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-2">
                    <div className="bg-slate-900/80 border border-slate-700/80 rounded-2xl p-3.5">
                      <p className="text-2xl font-black text-white tabular-nums">{selectedZone.issues}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">Active Reports</p>
                    </div>
                    <div className="bg-slate-900/80 border border-slate-700/80 rounded-2xl p-3.5">
                      <p className="text-2xl font-black text-rose-400 tabular-nums">{selectedZone.urgent}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">Urgent Priority</p>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4 space-y-2">
                    <p className="text-xs text-slate-400 font-medium">Top Reported Problem:</p>
                    <p className="text-sm font-bold text-white flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      {selectedZone.topIssue}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-slate-400">
                    <div className="flex items-center justify-between">
                      <span>Assigned Municipality:</span>
                      <strong className="text-slate-200">Pandharpur Nagar Parishad</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Inspection Frequency:</span>
                      <strong className="text-slate-200">Daily Patrol</strong>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-400">Click any colored circle on the map to inspect ward metrics.</p>
              )}
            </div>

            <div className="pt-6 border-t border-slate-700/60 mt-6 space-y-3">
              <Link
                to="/report"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white font-bold text-sm shadow-lg transition-all"
              >
                <MapPin className="w-4 h-4" />
                <span>Report an Issue in {selectedZone ? selectedZone.ward : 'Pandharpur'}</span>
              </Link>
              <Link
                to="/map"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-950 text-slate-300 hover:text-white font-semibold text-xs border border-slate-700 transition-all"
              >
                <span>View Full Civic GIS Map with All 15 Wards →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
