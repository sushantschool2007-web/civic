import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useCivic } from '../context/CivicContext';
import {
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Filter,
  RefreshCw,
  Info,
  ZoomIn,
} from 'lucide-react';

// ── Pandharpur ward zone definitions ────────────────────────────────────────
interface ZoneData {
  id: string;
  name: string;
  ward: string;
  center: [number, number];
  radius: number; // meters
  issueCount: number;
  urgentCount: number;
  resolvedCount: number;
  category: 'critical' | 'high' | 'moderate' | 'low' | 'clean';
  topIssue: string;
  population: number;
}

const PANDHARPUR_ZONES: ZoneData[] = [
  {
    id: 'z1',
    name: 'Vitthal Mandir Road',
    ward: 'Ward 7',
    center: [17.6805, 75.3310],
    radius: 280,
    issueCount: 34,
    urgentCount: 8,
    resolvedCount: 12,
    category: 'critical',
    topIssue: 'Roads & Potholes',
    population: 4200,
  },
  {
    id: 'z2',
    name: 'Bhima Ghat Area',
    ward: 'Ward 3',
    center: [17.6773, 75.3289],
    radius: 250,
    issueCount: 28,
    urgentCount: 5,
    resolvedCount: 9,
    category: 'high',
    topIssue: 'Garbage & Waste',
    population: 3100,
  },
  {
    id: 'z3',
    name: 'Mallikarjun Chowk',
    ward: 'Ward 5',
    center: [17.6820, 75.3350],
    radius: 220,
    issueCount: 41,
    urgentCount: 11,
    resolvedCount: 15,
    category: 'critical',
    topIssue: 'Water Supply',
    population: 5600,
  },
  {
    id: 'z4',
    name: 'Solapur Highway',
    ward: 'Ward 9',
    center: [17.6855, 75.3400],
    radius: 300,
    issueCount: 19,
    urgentCount: 2,
    resolvedCount: 14,
    category: 'moderate',
    topIssue: 'Streetlights',
    population: 2800,
  },
  {
    id: 'z5',
    name: 'Wakhare Colony',
    ward: 'Ward 6',
    center: [17.6840, 75.3275],
    radius: 240,
    issueCount: 22,
    urgentCount: 4,
    resolvedCount: 16,
    category: 'high',
    topIssue: 'Drainage & Sewage',
    population: 3800,
  },
  {
    id: 'z6',
    name: 'Nagar Parishad Road',
    ward: 'Ward 2',
    center: [17.6795, 75.3330],
    radius: 200,
    issueCount: 11,
    urgentCount: 1,
    resolvedCount: 9,
    category: 'moderate',
    topIssue: 'Public Infrastructure',
    population: 2200,
  },
  {
    id: 'z7',
    name: 'Pandharpur Old Town',
    ward: 'Ward 1',
    center: [17.6760, 75.3260],
    radius: 260,
    issueCount: 8,
    urgentCount: 0,
    resolvedCount: 7,
    category: 'low',
    topIssue: 'Streetlights',
    population: 1900,
  },
  {
    id: 'z8',
    name: 'Mangalvedha Road',
    ward: 'Ward 12',
    center: [17.6880, 75.3340],
    radius: 280,
    issueCount: 4,
    urgentCount: 0,
    resolvedCount: 4,
    category: 'clean',
    topIssue: '—',
    population: 1600,
  },
  {
    id: 'z9',
    name: 'Pandharpur Bus Stand',
    ward: 'Ward 8',
    center: [17.6830, 75.3295],
    radius: 190,
    issueCount: 16,
    urgentCount: 3,
    resolvedCount: 10,
    category: 'moderate',
    topIssue: 'Roads & Potholes',
    population: 2100,
  },
  {
    id: 'z10',
    name: 'Sangameshwar Nagar',
    ward: 'Ward 11',
    center: [17.6750, 75.3370],
    radius: 210,
    issueCount: 6,
    urgentCount: 0,
    resolvedCount: 6,
    category: 'low',
    topIssue: 'Water Supply',
    population: 1400,
  },
  {
    id: 'z11',
    name: 'Padmavati Colony',
    ward: 'Ward 4',
    center: [17.6810, 75.3230],
    radius: 230,
    issueCount: 13,
    urgentCount: 2,
    resolvedCount: 8,
    category: 'moderate',
    topIssue: 'Garbage & Waste',
    population: 2700,
  },
  {
    id: 'z12',
    name: 'Kanhoba Nagar',
    ward: 'Ward 15',
    center: [17.6740, 75.3420],
    radius: 220,
    issueCount: 3,
    urgentCount: 0,
    resolvedCount: 3,
    category: 'clean',
    topIssue: '—',
    population: 1100,
  },
];

// ── Zone color config ────────────────────────────────────────────────────────
const ZONE_CONFIG = {
  critical: {
    fill: '#ef4444',
    stroke: '#b91c1c',
    label: 'Critical',
    desc: '30+ active issues / urgent alerts',
  },
  high: {
    fill: '#f97316',
    stroke: '#c2410c',
    label: 'High',
    desc: '20–29 active issues',
  },
  moderate: {
    fill: '#eab308',
    stroke: '#a16207',
    label: 'Moderate',
    desc: '10–19 active issues',
  },
  low: {
    fill: '#22c55e',
    stroke: '#15803d',
    label: 'Low',
    desc: '4–9 active issues',
  },
  clean: {
    fill: '#3b82f6',
    stroke: '#1d4ed8',
    label: 'Clean',
    desc: 'All issues resolved / minimal activity',
  },
} as const;

const ZONE_ENTRIES = Object.entries(ZONE_CONFIG) as [ZoneData['category'], (typeof ZONE_CONFIG)[keyof typeof ZONE_CONFIG]][];

type CategoryFilter = 'all' | ZoneData['category'];

// Fix Leaflet icon paths with Vite
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// ── Component ────────────────────────────────────────────────────────────────
export const CivicMapPage: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const circlesRef = useRef<Map<string, L.Circle>>(new Map());
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const { issues } = useCivic();

  const [selectedZone, setSelectedZone] = useState<ZoneData | null>(null);
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [showLegend, setShowLegend] = useState(true);
  const [mapStyle, setMapStyle] = useState<'standard' | 'dark' | 'satellite'>('standard');

  const TILE_LAYERS = {
    standard: {
      url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    },
    dark: {
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      attribution: '&copy; OpenStreetMap &copy; CARTO',
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri, DigitalGlobe',
    },
  };

  // Init map once
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [17.6805, 75.3310],
      zoom: 14,
      zoomControl: false,
    });

    const tile = L.tileLayer(TILE_LAYERS.standard.url, {
      attribution: TILE_LAYERS.standard.attribution,
      maxZoom: 19,
    }).addTo(map);
    tileLayerRef.current = tile;

    mapInstanceRef.current = map;
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Draw zone circles
    PANDHARPUR_ZONES.forEach((zone) => {
      const cfg = ZONE_CONFIG[zone.category];
      const circle = L.circle(zone.center, {
        radius: zone.radius,
        fillColor: cfg.fill,
        fillOpacity: 0.38,
        color: cfg.stroke,
        weight: 2.5,
        opacity: 0.85,
      }).addTo(map);

      circle.bindTooltip(
        `<div style="font-family:system-ui;font-size:12px;font-weight:700;color:#1e293b;padding:4px 2px">
          ${zone.name}<br/>
          <span style="color:${cfg.fill};font-size:11px">${cfg.label} Zone &mdash; ${zone.issueCount} issues</span>
        </div>`,
        { permanent: false, sticky: true, direction: 'top' }
      );

      circle.on('click', () => {
        setSelectedZone(zone);
        map.panTo(zone.center);
      });

      circlesRef.current.set(zone.id, circle);
    });

    // Draw issue pins
    issues.forEach((issue) => {
      if (!issue.coordinates) return;
      const pinColor =
        issue.priority === 'urgent' ? '#ef4444' :
        issue.priority === 'high' ? '#f97316' : '#eab308';

      L.circleMarker([issue.coordinates.lat, issue.coordinates.lng], {
        radius: 8,
        fillColor: pinColor,
        fillOpacity: 1,
        color: '#fff',
        weight: 2,
      })
        .addTo(map)
        .bindTooltip(
          `<div style="font-family:system-ui;font-size:11px;max-width:180px">
            <strong>${issue.title}</strong><br/>
            <span style="color:#64748b">${issue.location}</span>
          </div>`,
          { sticky: true }
        );
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      circlesRef.current.clear();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter circles
  useEffect(() => {
    circlesRef.current.forEach((circle, id) => {
      const zone = PANDHARPUR_ZONES.find((z) => z.id === id);
      if (!zone) return;
      if (filter === 'all' || zone.category === filter) {
        circle.setStyle({ fillOpacity: 0.38, opacity: 0.85, weight: 2.5 });
      } else {
        circle.setStyle({ fillOpacity: 0.05, opacity: 0.15, weight: 1 });
      }
    });
  }, [filter]);

  // Swap tile layer
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (tileLayerRef.current) map.removeLayer(tileLayerRef.current);
    const tile = L.tileLayer(TILE_LAYERS[mapStyle].url, {
      attribution: TILE_LAYERS[mapStyle].attribution,
      maxZoom: 19,
    }).addTo(map);
    tileLayerRef.current = tile;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapStyle]);

  const totalIssues = PANDHARPUR_ZONES.reduce((s, z) => s + z.issueCount, 0);
  const totalUrgent = PANDHARPUR_ZONES.reduce((s, z) => s + z.urgentCount, 0);
  const totalResolved = PANDHARPUR_ZONES.reduce((s, z) => s + z.resolvedCount, 0);
  const criticalZones = PANDHARPUR_ZONES.filter((z) => z.category === 'critical').length;

  const visibleZones = filter === 'all'
    ? PANDHARPUR_ZONES
    : PANDHARPUR_ZONES.filter((z) => z.category === filter);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/60 px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center shadow-md">
                <Layers className="w-4 h-4 text-white" />
              </div>
              <span className="text-[11px] font-bold text-sky-400 uppercase tracking-widest">Civic Intelligence Layer</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Pandharpur Issue Density Map
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">
              Real-time color-coded civic problem zones &middot; Solapur District, Maharashtra
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Total Issues', value: totalIssues, Icon: MapPin, color: 'text-sky-400' },
              { label: 'Urgent', value: totalUrgent, Icon: Flame, color: 'text-red-400' },
              { label: 'Resolved', value: totalResolved, Icon: CheckCircle2, color: 'text-emerald-400' },
              { label: 'Critical Zones', value: criticalZones, Icon: AlertTriangle, color: 'text-amber-400' },
            ].map(({ label, value, Icon, color }) => (
              <div key={label} className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 rounded-xl px-3.5 py-2 shadow">
                <Icon className={`w-4 h-4 ${color}`} />
                <div>
                  <p className={`text-lg font-extrabold tabular-nums ${color}`}>{value}</p>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900/90 border-b border-slate-700/50 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-xs text-slate-400 font-semibold">Filter Zone:</span>

          {(['all', 'critical', 'high', 'moderate', 'low', 'clean'] as const).map((cat) => {
            const isActive = filter === cat;
            const cfg = cat !== 'all' ? ZONE_CONFIG[cat] : null;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs px-3 py-1.5 rounded-lg font-semibold border transition-all ${
                  isActive
                    ? 'text-white shadow-sm'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white hover:border-slate-500'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: cfg ? cfg.fill + 'cc' : '#0284c7',
                        borderColor: cfg ? cfg.stroke : '#0369a1',
                      }
                    : {}
                }
              >
                {cat === 'all' ? 'All Zones' : ZONE_CONFIG[cat].label}
              </button>
            );
          })}

          <div className="ml-auto flex items-center gap-2">
            {/* Map Style */}
            <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-lg p-1">
              {(['standard', 'dark', 'satellite'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setMapStyle(s)}
                  className={`text-[11px] px-2.5 py-1 rounded-md font-semibold capitalize transition-all ${
                    mapStyle === s ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowLegend(!showLegend)}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                showLegend
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              Legend
            </button>

            <button
              onClick={() => {
                setFilter('all');
                setSelectedZone(null);
                mapInstanceRef.current?.setView([17.6805, 75.3310], 14);
              }}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all font-semibold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Map area */}
      <div className="flex-1 relative" style={{ minHeight: '520px' }}>
        {/* Legend */}
        {showLegend && (
          <div className="absolute left-3 top-3 z-[1000] w-56 bg-slate-900/96 backdrop-blur-md border border-slate-700/70 rounded-2xl shadow-2xl p-4 space-y-2.5">
            <p className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5 mb-1">
              <Layers className="w-3.5 h-3.5 text-sky-400" />
              Zone Legend
            </p>
            {ZONE_ENTRIES.map(([key, cfg]) => (
              <button
                key={key}
                onClick={() => setFilter(filter === key ? 'all' : key)}
                className={`w-full flex items-start gap-2.5 text-left rounded-lg px-2 py-1.5 transition-all ${
                  filter === key ? 'bg-slate-800 ring-1 ring-slate-600' : 'hover:bg-slate-800/60'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full mt-0.5 shrink-0" style={{ backgroundColor: cfg.fill }} />
                <div>
                  <p className="text-xs font-bold text-white">{cfg.label}</p>
                  <p className="text-[10px] text-slate-400 leading-tight">{cfg.desc}</p>
                </div>
              </button>
            ))}
            <div className="pt-2 border-t border-slate-700/60 space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Issue Pins</p>
              {[
                { color: '#ef4444', label: 'Urgent' },
                { color: '#f97316', label: 'High priority' },
                { color: '#eab308', label: 'Medium priority' },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="w-3 h-3 rounded-full border-2 border-white shrink-0" style={{ backgroundColor: color }} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leaflet map container */}
        <div ref={mapRef} className="absolute inset-0 z-0" />

        {/* Selected zone panel */}
        {selectedZone && (
          <div className="absolute right-3 top-3 z-[1000] w-72 bg-slate-900/97 backdrop-blur-md border border-slate-700/70 rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-5 py-4 relative overflow-hidden" style={{ backgroundColor: ZONE_CONFIG[selectedZone.category].fill + '20' }}>
              <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(circle at 80% 50%, ${ZONE_CONFIG[selectedZone.category].fill}, transparent 70%)` }} />
              <div className="relative z-10 flex items-start justify-between gap-2">
                <div>
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full border inline-block mb-1.5"
                    style={{ color: ZONE_CONFIG[selectedZone.category].fill, borderColor: ZONE_CONFIG[selectedZone.category].fill + '60', backgroundColor: ZONE_CONFIG[selectedZone.category].fill + '18' }}
                  >
                    {ZONE_CONFIG[selectedZone.category].label} Zone
                  </span>
                  <p className="text-base font-extrabold text-white leading-tight">{selectedZone.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{selectedZone.ward} · Pandharpur, Solapur</p>
                </div>
                <button onClick={() => setSelectedZone(null)} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-700/50 transition-colors shrink-0">
                  ✕
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-700/60 border-b border-slate-700/60">
              {[
                { label: 'Active', value: selectedZone.issueCount - selectedZone.resolvedCount, color: 'text-amber-400' },
                { label: 'Urgent', value: selectedZone.urgentCount, color: 'text-red-400' },
                { label: 'Resolved', value: selectedZone.resolvedCount, color: 'text-emerald-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="px-4 py-3 text-center">
                  <p className={`text-xl font-extrabold ${color} tabular-nums`}>{value}</p>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            <div className="p-4 space-y-3 text-xs">
              {[
                { label: 'Top Issue Type', value: selectedZone.topIssue, cls: 'font-bold text-white bg-slate-800 px-2 py-0.5 rounded-lg' },
                { label: 'Est. Population', value: selectedZone.population.toLocaleString(), cls: 'font-bold text-white' },
                { label: 'Issue Rate', value: `${((selectedZone.issueCount / selectedZone.population) * 1000).toFixed(1)} per 1000`, cls: 'font-bold text-white' },
              ].map(({ label, value, cls }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-slate-400">{label}</span>
                  <span className={cls}>{value}</span>
                </div>
              ))}

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-slate-400">Resolution Progress</span>
                  <span className="font-bold text-emerald-400">
                    {Math.round((selectedZone.resolvedCount / selectedZone.issueCount) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${(selectedZone.resolvedCount / selectedZone.issueCount) * 100}%`, backgroundColor: ZONE_CONFIG[selectedZone.category].fill }}
                  />
                </div>
              </div>

              <a
                href="/issues"
                className="flex items-center justify-center gap-1.5 w-full mt-2 py-2.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: ZONE_CONFIG[selectedZone.category].fill }}
              >
                <MapPin className="w-3.5 h-3.5" />
                View Issues in This Zone
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Zone table */}
      <div className="bg-slate-900 border-t border-slate-700/60 px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-sm font-extrabold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-sky-400" />
            All Civic Zones — Pandharpur ({visibleZones.length} zones)
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-700/60">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-800/80 border-b border-slate-700/60">
                  {['Zone', 'Ward', 'Status', 'Active', 'Urgent', 'Resolved', 'Top Problem', 'Focus'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-[10px] font-extrabold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {visibleZones.map((zone) => {
                  const cfg = ZONE_CONFIG[zone.category];
                  const isSelected = selectedZone?.id === zone.id;
                  return (
                    <tr
                      key={zone.id}
                      className={`cursor-pointer transition-colors ${isSelected ? 'bg-slate-800' : 'hover:bg-slate-800/50'}`}
                      onClick={() => {
                        setSelectedZone(zone);
                        mapInstanceRef.current?.panTo(zone.center);
                        mapInstanceRef.current?.setZoom(15);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <td className="px-4 py-3 font-semibold text-white whitespace-nowrap">{zone.name}</td>
                      <td className="px-4 py-3 text-slate-400">{zone.ward}</td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border"
                          style={{ color: cfg.fill, borderColor: cfg.fill + '50', backgroundColor: cfg.fill + '18' }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.fill }} />
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-amber-400 font-bold tabular-nums">{zone.issueCount - zone.resolvedCount}</td>
                      <td className="px-4 py-3">
                        <span className={`font-bold tabular-nums ${zone.urgentCount > 0 ? 'text-red-400' : 'text-slate-500'}`}>
                          {zone.urgentCount}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-emerald-400 font-bold tabular-nums">{zone.resolvedCount}</td>
                      <td className="px-4 py-3 text-slate-300">{zone.topIssue}</td>
                      <td className="px-4 py-3">
                        <button
                          className="text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1 hover:underline"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedZone(zone);
                            mapInstanceRef.current?.panTo(zone.center);
                            mapInstanceRef.current?.setZoom(16);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                        >
                          <ZoomIn className="w-3 h-3" />
                          Focus
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-slate-600 mt-3 text-right">
            &copy; OpenStreetMap contributors &middot; &copy; CARTO &middot; Data: Pandharpur Nagar Parishad CivicConnect
          </p>
        </div>
      </div>
    </div>
  );
};
