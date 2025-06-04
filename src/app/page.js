import Image from "next/image";
import TestimonialsSection from "./pages/Testimonial/Testimonial";
import GlassmorphismNavbar from "./pages/GlassmorphismNavbar/GlassmorphismNavbar";
import HeroSection from "./pages/HeroSection/HeroSection";
import HowItWorksSection from "./pages/HowItWork/HowItWork";
import FeaturesSection from "./pages/FeatureSection/FeatureSection";
// import TestimonialsSection from "./pages/Testimonial";

export default function Home() {
  return (
   <>
   <div className="bg-black"> <div className="m-auto w-[70%] ">

 <HeroSection/>
   <HowItWorksSection />
   <FeaturesSection />
   <TestimonialsSection />

   </div></div>
  
  
   </>
  );
}
