import HeroSection from "../components/landing/HeroSection";
import FeatureCard from "../components/landing/FeatureCard";
import TestimonialSection from "../components/landing/TestimonialSection";
import CTABanner from "../components/landing/CTABanner";
import Footer from "../components/layout/Footer";

function LandingPage() {
  return (
    <>
      <HeroSection />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          margin: "40px",
          flexWrap: "wrap",
        }}
      >
        <FeatureCard
          title="React"
          description="Build modern web applications."
        />

        <FeatureCard
          title="JavaScript"
          description="Master frontend programming."
        />

        <FeatureCard
          title="AI Learning"
          description="Learn AI with real-world projects."
        />
      </div>

      <TestimonialSection />

      <CTABanner />

      <Footer />
    </>
  );
}

export default LandingPage; 