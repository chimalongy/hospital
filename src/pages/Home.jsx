import React from 'react';
import Hero from '../components/Sections/Hero';
import WhyChooseUs from '../components/Sections/WhyChooseUs';
import MeetDoctors from '../components/Sections/MeetDoctors';
import TreatmentJourney from '../components/Sections/TreatmentJourney';
import ServicesPreview from '../components/Sections/ServicesPreview';
import Testimonials from '../components/Sections/Testimonials';
import StatsCounter from '../components/Sections/StatsCounter';
import FAQ from '../components/Sections/FAQ';
import CTABand from '../components/Sections/CTABand';
import InsuranceCarousel from '../components/Sections/InsuranceCarousel';
import VirtualTour from '../components/Sections/VirtualTour';

const Home = () => {
  return (
    <div className="pt-16">
      <Hero />
      <WhyChooseUs />
      <StatsCounter />
      <ServicesPreview />
      <MeetDoctors />
      <TreatmentJourney />
      <Testimonials />
      {/* <InsuranceCarousel /> */}
      <VirtualTour />
      <FAQ />
      <CTABand />
    </div>
  );
};

export default Home;