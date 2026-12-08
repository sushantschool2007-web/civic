import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCivic } from '../context/CivicContext';
import type { IssueCategory, IssuePriority, Issue } from '../types/issue';
import { CATEGORIES_CONFIG } from '../data/mockData';
import { SAMPLE_ISSUE_PHOTOS } from '../data/samplePhotos';
import { InteractiveMapPicker } from '../components/report/InteractiveMapPicker';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Camera,
  ArrowRight,
  Sparkles,
  Loader2,
  FileText,
  Layers,
} from 'lucide-react';


export const ReportIssuePage: React.FC = () => {
  const { addIssue } = useCivic();
  const navigate = useNavigate();

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<IssueCategory>('roads');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [landmark, setLandmark] = useState('');
  const [priority, setPriority] = useState<IssuePriority>('medium');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [coordinates, setCoordinates] = useState({ lat: 17.6805, lng: 75.3310 });

  // UI State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedIssue, setSubmittedIssue] = useState<Issue | null>(null);

  // Handle Image File Upload (local file preview)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
        if (errors.image) {
          setErrors((prev) => ({ ...prev, image: '' }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = 'Please enter a clear problem title.';
    } else if (title.trim().length < 6) {
      newErrors.title = 'Problem title should be at least 6 characters.';
    }

    if (!category) {
      newErrors.category = 'Please choose a category.';
    }

    if (!description.trim()) {
      newErrors.description = 'Please describe the problem in detail.';
    } else if (description.trim().length < 15) {
      newErrors.description = 'Description should be at least 15 characters so workers understand the issue.';
    }

    if (!location.trim()) {
      newErrors.location = 'Please provide the street address or location.';
    }

    if (!imageUrl) {
      newErrors.image = 'Please upload a photo or pick a sample photo proof.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to top of form to show errors
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newIssue = addIssue({
        title: title.trim(),
        category,
        description: description.trim(),
        location: location.trim(),
        landmark: landmark.trim() || undefined,
        coordinates,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
        priority,
        isAnonymous,
      });

      setIsSubmitting(false);
      setSubmittedIssue(newIssue);
      window.scrollTo({ top: 60, behavior: 'smooth' });
    }, 1200);
  };

  const handleResetForm = () => {
    setTitle('');
    setCategory('roads');
    setDescription('');
    setLocation('');
    setLandmark('');
    setPriority('medium');
    setImageUrl('');
    setIsAnonymous(false);
    setErrors({});
    setSubmittedIssue(null);
  };

  // SUCCESS STATE VIEW
  if (submittedIssue) {
    return (
      <div className="min-h-screen py-16 bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl mx-auto flex items-center justify-center border border-emerald-200 shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Report Successfully Logged</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Thank You for Being an Active Citizen!
            </h1>
            <p className="text-slate-600 text-sm mt-2 max-w-md mx-auto">
              Your civic report has been assigned an official municipal tracking ID and routed to the corresponding ward department.
            </p>
          </div>

          {/* Generated Demo Ticket Badge */}
          <div className="bg-sky-50/70 border-2 border-dashed border-sky-300 rounded-2xl p-6 text-center max-w-md mx-auto">
            <p className="text-xs uppercase font-bold text-sky-700 tracking-wider">
              Official Complaint Tracking ID
            </p>
            <p className="text-3xl font-mono font-extrabold text-sky-950 mt-1 select-all">
              {submittedIssue.id}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Save or share this ticket ID to monitor repair progress at any municipal kiosk or online.
            </p>
          </div>

          {/* Submission Summary Card */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Problem Title:</span>
              <strong className="text-slate-900 font-semibold">{submittedIssue.title}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Department Assigned:</span>
              <span className="text-sky-700 font-semibold">{submittedIssue.assignedDepartment}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Location:</span>
              <span className="text-slate-700 font-medium">{submittedIssue.location}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Initial Status:</span>
              <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded text-[11px]">
                Pending Verification
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Track on Citizen Dashboard</span>
            </button>

            <button
              onClick={() => navigate('/issues')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-300 transition-all"
            >
              <span>View in Explore Issues</span>
            </button>

            <button
              onClick={handleResetForm}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold text-sm border border-teal-200 transition-all"
            >
              <span>Report Another Problem</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="mb-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-semibold mb-3">
            <Camera className="w-3.5 h-3.5 text-sky-600" />
            <span>Citizen Incident Dispatch Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Report a Civic Problem
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
            Notice a broken road, water leak, or uncollected garbage in your neighborhood? Fill out this verified report to trigger municipal dispatch.
          </p>
        </div>

        {/* Main Reporting Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 sm:p-10 space-y-8"
        >
          {/* Section 1: Problem Basics */}
          <div className="space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-sky-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                Problem Details
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Specify the exact civic failure and category.</p>
            </div>

            {/* Problem Title */}
            <div>
              <label htmlFor="problem-title" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                Problem Title <span className="text-rose-500">*</span>
              </label>
              <input
                id="problem-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                }}
                placeholder="e.g. Pothole near Vitthal Mandir Gate, Bhima Ghat Road waterlogging"
                className={`w-full px-4 py-3 rounded-xl text-sm border bg-slate-50/50 focus:bg-white transition-all focus:outline-hidden focus:ring-2 ${
                  errors.title
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-sky-500 focus:ring-sky-100'
                }`}
              />
              {errors.title && (
                <p className="text-xs text-rose-600 font-medium mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.title}
                </p>
              )}
            </div>

            {/* Category Dropdown & Priority Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="problem-category" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  id="problem-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as IssueCategory)}
                  className="w-full px-4 py-3 rounded-xl text-sm border border-slate-300 bg-slate-50/50 focus:bg-white focus:outline-hidden focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all font-medium"
                >
                  {CATEGORIES_CONFIG.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="problem-priority" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Severity / Priority Level
                </label>
                <select
                  id="problem-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as IssuePriority)}
                  className="w-full px-4 py-3 rounded-xl text-sm border border-slate-300 bg-slate-50/50 focus:bg-white focus:outline-hidden focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all font-medium"
                >
                  <option value="low">Low (Minor aesthetic or slow issue)</option>
                  <option value="medium">Medium (Standard community inconvenience)</option>
                  <option value="high">High (Impacting pedestrian/traffic movement)</option>
                  <option value="urgent">Urgent (Safety hazard / flooding / electrical threat)</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="problem-description" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                Detailed Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="problem-description"
                rows={4}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
                }}
                placeholder="Describe how severe the problem is, how long it has persisted, and if it poses risks to vehicles, children, or elderly residents..."
                className={`w-full px-4 py-3 rounded-xl text-sm border bg-slate-50/50 focus:bg-white transition-all focus:outline-hidden focus:ring-2 ${
                  errors.description
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-sky-500 focus:ring-sky-100'
                }`}
              />
              <div className="flex items-center justify-between text-xs text-slate-400 mt-1">
                <span>{description.length} characters</span>
                {errors.description && (
                  <span className="text-rose-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Photo Proof */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-teal-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                Upload Photo Proof <span className="text-rose-500">*</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Visual proof is mandatory for municipal dispatch validation.
              </p>
            </div>

            {/* Upload Area & Image Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* File Dropzone */}
              <div className="relative border-2 border-dashed border-slate-300 hover:border-sky-500 rounded-2xl p-6 text-center bg-slate-50/50 hover:bg-sky-50/20 transition-all flex flex-col items-center justify-center group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-slate-800">
                  Click to browse or drop an image
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Supports PNG, JPG, WEBP up to 10MB
                </p>
              </div>

              {/* Preview Box */}
              <div className="border border-slate-200 rounded-2xl p-3 bg-slate-50 flex flex-col justify-center items-center h-48 overflow-hidden relative">
                {imageUrl ? (
                  <div className="w-full h-full relative rounded-xl overflow-hidden">
                    <img
                      src={imageUrl}
                      alt="Problem Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md">
                      <CheckCircle2 className="w-3 h-3" /> Photo Attached
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-slate-400 p-4">
                    <Camera className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-xs font-medium">No photo selected yet</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Preview appears here</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Demo Sample Photos */}
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>Or select a sample civic photo for fast demo testing:</span>
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {SAMPLE_ISSUE_PHOTOS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setImageUrl(sample.url);
                      if (errors.image) setErrors((prev) => ({ ...prev, image: '' }));
                    }}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all h-16 ${
                      imageUrl === sample.url
                        ? 'border-teal-500 ring-2 ring-teal-300 scale-102'
                        : 'border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <img
                      src={sample.url}
                      alt={sample.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-slate-900/80 text-white text-[9px] font-bold py-0.5 text-center truncate px-1">
                      {sample.name}
                    </span>
                  </button>
                ))}
              </div>
              {errors.image && (
                <p className="text-xs text-rose-600 font-medium mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.image}
                </p>
              )}
            </div>
          </div>

          {/* Section 3: Location & Interactive Map */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs flex items-center justify-center font-bold">3</span>
                Location & Geotagging <span className="text-rose-500">*</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Exact geolocation ensures maintenance trucks reach the precise site.
              </p>
            </div>

            {/* Address input & Landmark */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="problem-location" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Street Address or Neighborhood <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    id="problem-location"
                    type="text"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (errors.location) setErrors((prev) => ({ ...prev, location: '' }));
                    }}
                    placeholder="e.g. Ward 7 Vitthal Mandir Road, Bhima Ghat Colony, Pandharpur"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm border bg-slate-50/50 focus:bg-white transition-all focus:outline-hidden focus:ring-2 ${
                      errors.location
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-300 focus:border-sky-500 focus:ring-sky-100'
                    }`}
                  />
                </div>
                {errors.location && (
                  <p className="text-xs text-rose-600 font-medium mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.location}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="problem-landmark" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Nearby Landmark (Optional)
                </label>
                <input
                  id="problem-landmark"
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g. Opposite Vitthal Mandir Main Gate / Near ST Bus Stand"
                  className="w-full px-4 py-3 rounded-xl text-sm border border-slate-300 bg-slate-50/50 focus:bg-white focus:outline-hidden focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all"
                />
              </div>
            </div>

            {/* Toggle Interactive Map Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowMap(!showMap)}
                className="text-xs font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1.5 mb-2"
              >
                <Layers className="w-4 h-4" />
                <span>{showMap ? 'Hide Interactive Map' : 'Open Interactive Map Selector'}</span>
              </button>

              {showMap && (
                <InteractiveMapPicker
                  selectedCoordinates={coordinates}
                  onLocationSelect={(loc) => {
                    setLocation(loc.address);
                    if (loc.landmark) setLandmark(loc.landmark);
                    setCoordinates({ lat: loc.lat, lng: loc.lng });
                    if (errors.location) setErrors((prev) => ({ ...prev, location: '' }));
                  }}
                />
              )}
            </div>
          </div>

          {/* Section 4: Privacy & Anonymity */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 border-slate-300"
              />
              <div>
                <span className="text-xs font-bold text-slate-800">
                  Report Anonymously
                </span>
                <p className="text-[11px] text-slate-500">
                  Hide your name from public view; only ward administrators see masked ID.
                </p>
              </div>
            </label>

            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              Citizen Protection Act
            </span>
          </div>

          {/* Submit Action Button */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 text-center sm:text-left">
              By submitting, you certify that this issue is genuine under municipal civic regulations.
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-600 via-sky-700 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-extrabold text-base shadow-lg shadow-sky-600/30 transition-all hover:scale-102 active:scale-98 disabled:opacity-70 disabled:pointer-events-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting to Municipal Triage...</span>
                </>
              ) : (
                <>
                  <span>Submit Problem Report</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
