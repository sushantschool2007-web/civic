import React, { useState } from 'react';
import { MapPin, Navigation, Crosshair } from 'lucide-react';


interface InteractiveMapPickerProps {
  onLocationSelect: (location: { address: string; lat: number; lng: number; landmark?: string }) => void;
  selectedCoordinates?: { lat: number; lng: number };
}

export const InteractiveMapPicker: React.FC<InteractiveMapPickerProps> = ({
  onLocationSelect,
  selectedCoordinates = { lat: 17.6805, lng: 75.3310 },
}) => {
  const [coords, setCoords] = useState(selectedCoordinates);
  const [pinPosition, setPinPosition] = useState({ x: 50, y: 50 }); // percentage
  const [locating, setLocating] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  const presets = [
    { name: 'Vitthal Mandir Main Gate', lat: 17.6805, lng: 75.3310, x: 35, y: 45 },
    { name: 'Bhima Ghat Steps', lat: 17.6773, lng: 75.3289, x: 65, y: 30 },
    { name: 'Mallikarjun Chowk, Ward 5', lat: 17.6820, lng: 75.3350, x: 45, y: 70 },
    { name: 'Nagar Parishad Road, Ward 2', lat: 17.6795, lng: 75.3330, x: 75, y: 60 },
  ];

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Convert percentage to approximate Pandharpur lat/lng bounding box
    const calculatedLat = 17.6650 + (y / 100) * 0.0400;
    const calculatedLng = 75.3150 + (x / 100) * 0.0400;

    const newCoords = { lat: calculatedLat, lng: calculatedLng };
    setPinPosition({ x, y });
    setCoords(newCoords);
    setSelectedPreset(null);

    const generatedAddress = `Ward ${Math.floor(x / 10) + 1}, Pandharpur, Solapur District — Grid Ref ${Math.round(x)}-${Math.round(y)}`;
    onLocationSelect({
      address: generatedAddress,
      lat: calculatedLat,
      lng: calculatedLng,
      landmark: 'Selected via Interactive Pandharpur Map Pin',
    });
  };

  const handleUseGPS = () => {
    setLocating(true);
    setTimeout(() => {
      const gpsCoords = { lat: 17.6805 + (Math.random() - 0.5) * 0.01, lng: 75.3310 + (Math.random() - 0.5) * 0.01 };
      setCoords(gpsCoords);
      setPinPosition({ x: 48, y: 52 });
      setLocating(false);
      onLocationSelect({
        address: 'Current Citizen Geolocation, Pandharpur, Solapur',
        lat: gpsCoords.lat,
        lng: gpsCoords.lng,
        landmark: 'Near Current GPS Device Position — Pandharpur',
      });
    }, 800);
  };

  const handleSelectPreset = (preset: typeof presets[0]) => {
    setSelectedPreset(preset.name);
    setCoords({ lat: preset.lat, lng: preset.lng });
    setPinPosition({ x: preset.x, y: preset.y });
    onLocationSelect({
      address: preset.name,
      lat: preset.lat,
      lng: preset.lng,
      landmark: 'Municipal Identified Landmark',
    });
  };

  return (
    <div className="space-y-3">
      {/* Top Map Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-700 flex items-center gap-1.5">
          <Crosshair className="w-4 h-4 text-sky-600" />
          Click anywhere on the map to pin exact problem coordinates:
        </span>

        <button
          type="button"
          onClick={handleUseGPS}
          disabled={locating}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 font-semibold border border-sky-200 transition-colors"
        >
          <Navigation className={`w-3.5 h-3.5 ${locating ? 'animate-spin' : ''}`} />
          <span>{locating ? 'Acquiring GPS...' : 'Use My GPS Location'}</span>
        </button>
      </div>

      {/* Map Canvas Simulator */}
      <div
        onClick={handleMapClick}
        className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border-2 border-slate-300 hover:border-sky-400 transition-colors cursor-crosshair bg-slate-900 shadow-inner select-none"
      >
        {/* Styled SVG City Grid Map Background */}
        <div className="absolute inset-0 bg-[#0f172a] opacity-90">
          {/* Grid lines */}
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(14, 165, 233, 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(14, 165, 233, 0.1) 1px, transparent 1px),
                linear-gradient(to right, rgba(20, 184, 166, 0.15) 2px, transparent 2px),
                linear-gradient(to bottom, rgba(20, 184, 166, 0.15) 2px, transparent 2px)
              `,
              backgroundSize: '24px 24px, 24px 24px, 96px 96px, 96px 96px',
            }}
          />
          {/* Simulated Roads */}
          <div className="absolute top-1/2 left-0 right-0 h-4 bg-slate-800/80 border-y border-sky-500/30 flex items-center justify-around">
            <span className="text-[9px] font-mono text-sky-400 tracking-wider">VITTHAL MANDIR MARG — SOLAPUR HWY</span>
          </div>
          <div className="absolute top-0 bottom-0 left-1/3 w-4 bg-slate-800/80 border-x border-teal-500/30 flex items-center justify-around">
            <span className="text-[9px] font-mono text-teal-400 rotate-90 tracking-wider">BHIMA GHAT ROAD</span>
          </div>
          <div className="absolute top-0 bottom-0 right-1/4 w-3 bg-slate-800/60 border-x border-slate-700" />
        </div>

        {/* Floating Pin Marker */}
        <div
          className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-300 pointer-events-none z-20"
          style={{ left: `${pinPosition.x}%`, top: `${pinPosition.y}%` }}
        >
          <div className="relative flex flex-col items-center">
            <div className="bg-rose-500 text-white p-1.5 rounded-full shadow-lg ring-4 ring-rose-500/30 animate-bounce">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="bg-slate-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow-md mt-1 whitespace-nowrap border border-white/20">
              {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
            </div>
          </div>
        </div>

        {/* Map Watermark & Help */}
        <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-md text-slate-300 text-[10px] font-mono px-2 py-1 rounded border border-white/10">
          Pandharpur City Grid • Solapur District • Click to adjust pin
        </div>

        <div className="absolute top-2 right-2 bg-teal-500/20 backdrop-blur-md text-teal-300 text-[10px] font-semibold px-2 py-1 rounded border border-teal-500/40">
          GPS Pin Active
        </div>
      </div>

      {/* Preset Landmarks */}
      <div>
        <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
          Or select a recognized city landmark:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                selectedPreset === preset.name
                  ? 'bg-sky-600 text-white border-sky-600 font-semibold shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
