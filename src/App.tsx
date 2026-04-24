import { useLenis } from './hooks/useLenis';
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import BrandMarquee from './sections/BrandMarquee';
import FeatureSpotlight from './sections/FeatureSpotlight';
import HowItWorks from './sections/HowItWorks';
import ProductShowcase from './sections/ProductShowcase';
import ModelBreakdown from './sections/ModelBreakdown';
import Pricing from './sections/Pricing';
import Testimonials from './sections/Testimonials';
import CTASection from './sections/CTASection';
import Footer from './sections/Footer';

export default function App() {
  useLenis();

  return (
    <div className="relative">
      <Navigation />
      <HeroSection />
      <BrandMarquee />
      <FeatureSpotlight />
      <HowItWorks />
      <ProductShowcase />
      <ModelBreakdown />
      <Pricing />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}
