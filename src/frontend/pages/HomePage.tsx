import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { StatsSection } from '../components/home/StatsSection';
import { TrustBannerSection } from '../components/home/TrustBannerSection';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { RecentIssuesSection } from '../components/home/RecentIssuesSection';
import { HomeZoneMapSection } from '../components/home/HomeZoneMapSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <StatsSection />
      <TrustBannerSection />
      <CategoriesSection />
      <RecentIssuesSection />
      <HomeZoneMapSection />
      <HowItWorksSection />
      <TestimonialsSection />
    </div>
  );
};
