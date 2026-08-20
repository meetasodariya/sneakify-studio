import Hero from "@/components/home/Hero";
import FeaturedSection from "@/components/home/FeaturedSection";
import HowItWorks from "@/components/home/HowItWorks";
import Bestsellers from "@/components/home/Bestsellers";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <HowItWorks />
      <Bestsellers />
      <Testimonials />
      <CTABanner />
    </>
  );
}
