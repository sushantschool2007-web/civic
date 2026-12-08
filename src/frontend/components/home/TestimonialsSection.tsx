import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  name: string;
  ward: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
  ticketId: string;
  resolved: string;
  category: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Priya Kulkarni',
    ward: 'Ward 7 — Vitthal Mandir, Pandharpur',
    role: 'Resident · 3 yrs',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    quote: 'I reported a massive pothole on Vitthal Mandir Road that had been there for months, dangerous for pilgrims. Within 48 hours CivicConnect sent me live updates — and by day 3, the road crew had patched it. Never thought a municipal portal could actually work this fast.',
    rating: 5,
    ticketId: 'CC-2026-2841',
    resolved: 'Resolved in 52 hrs',
    category: 'Roads & Potholes',
  },
  {
    name: 'Rajesh Shinde',
    ward: 'Ward 3 — Bhima Ghat, Pandharpur',
    role: 'Shop Owner · 8 yrs',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    quote: 'The garbage pile near Bhima Ghat was driving away pilgrims and customers for weeks. After filing on CivicConnect with a photo, the Solid Waste team arrived the next morning. Ticket CC-2026-1192 — closed in 19 hours. Truly impressive.',
    rating: 5,
    ticketId: 'CC-2026-1192',
    resolved: 'Resolved in 19 hrs',
    category: 'Garbage & Waste',
  },
  {
    name: 'Sunita Pawar',
    ward: 'Ward 9 — Solapur Highway, Pandharpur',
    role: 'Teacher · 5 yrs',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80',
    quote: "The streetlight near our school on Solapur Highway had been dark for a month — a real safety risk for children. I filed on CivicConnect with a night photo. The electrical team came by day two and fixed it. Every step was trackable on the dashboard — this is how governance should work.",
    rating: 5,
    ticketId: 'CC-2026-3677',
    resolved: 'Resolved in 38 hrs',
    category: 'Streetlights',
  },
  {
    name: 'Amitabh Jadhav',
    ward: 'Ward 5 — Mallikarjun Chowk, Pandharpur',
    role: 'IT Professional · 2 yrs',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
    quote: 'Water pressure in our colony had been poor for 3 weeks. The Jal Puravatha Vibhag responded to my CivicConnect complaint within 6 hours. The live timeline updates kept me informed at every step — from inspection to pipe repair. 10/10 experience.',
    rating: 5,
    ticketId: 'CC-2026-5014',
    resolved: 'Resolved in 31 hrs',
    category: 'Water Supply',
  },
  {
    name: 'Fatima Shaikh',
    ward: 'Ward 6 — Wakhare Colony, Pandharpur',
    role: 'Community Leader · 12 yrs',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    quote: "Our lane in Wakhare Colony floods every monsoon and no one ever listened. I filed a drainage complaint with photos on CivicConnect — 84 neighbours upvoted it. The flood control team inspected within 24 hrs and cleared the blockage. This platform gives citizens real power.",
    rating: 5,
    ticketId: 'CC-2026-6203',
    resolved: 'Resolved in 4 days',
    category: 'Drainage & Sewage',
  },
];

export const TestimonialsSection: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = (idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setIsAnimating(false);
    }, 220);
  };

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => {
      goTo((current + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(id);
  }, [current]);

  const t = TESTIMONIALS[current];

  return (
    <section className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
            <Star className="w-3.5 h-3.5 text-emerald-600" />
            <span>Citizen Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Real People. Real Problems. Real Results.
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Over 9,800 citizens of Pandharpur, Solapur have used CivicConnect to resolve civic issues in their neighborhoods.
          </p>
        </div>

        {/* Main featured testimonial */}
        <div className={`transition-opacity duration-200 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          <div className="bg-gradient-to-br from-sky-50 to-teal-50 border border-sky-200/60 rounded-3xl p-8 md:p-12 relative overflow-hidden mb-6 shadow-sm">
            <Quote className="absolute top-6 right-8 w-16 h-16 text-sky-200 opacity-60" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10">
              {/* Author info */}
              <div className="flex flex-col items-center md:items-start gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-20 h-20 rounded-2xl object-cover shadow-lg ring-4 ring-white"
                />
                <div className="text-center md:text-left">
                  <p className="font-bold text-slate-900 text-lg">{t.name}</p>
                  <p className="text-sm text-teal-700 font-medium">{t.ward}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t.role}</p>
                  <div className="flex items-center gap-0.5 mt-2 justify-center md:justify-start">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Ticket info */}
                <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs w-full text-center md:text-left shadow-sm">
                  <p className="font-mono-civic font-bold text-sky-700 text-sm">{t.ticketId}</p>
                  <p className="text-slate-400 mt-0.5">{t.category}</p>
                  <p className="font-semibold text-emerald-600 mt-1 flex items-center gap-1 justify-center md:justify-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                    {t.resolved}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div className="md:col-span-2">
                <blockquote className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
                  "{t.quote}"
                </blockquote>
              </div>
            </div>
          </div>

          {/* Navigation row + thumbnails */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-200 ${
                    i === current
                      ? 'w-8 h-2 bg-sky-600 rounded-full'
                      : 'w-2 h-2 bg-slate-300 rounded-full hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              {/* Small avatar strip */}
              <div className="hidden sm:flex items-center -space-x-2">
                {TESTIMONIALS.map((test, i) => (
                  <button key={i} onClick={() => goTo(i)}>
                    <img
                      src={test.avatar}
                      alt={test.name}
                      className={`w-8 h-8 rounded-full object-cover border-2 transition-all ${
                        i === current ? 'border-sky-500 scale-110 z-10' : 'border-white opacity-60 hover:opacity-100'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  className="w-9 h-9 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50 flex items-center justify-center text-slate-600 hover:text-sky-700 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => goTo((current + 1) % TESTIMONIALS.length)}
                  className="w-9 h-9 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50 flex items-center justify-center text-slate-600 hover:text-sky-700 transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
