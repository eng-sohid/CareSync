import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import FeaturedDoctors from "@/components/home/FeaturedDoctors";
import Departments from "@/components/home/Departments";
import HowItWorks from "@/components/home/HowItWorks";
import TrustMetrics from "@/components/home/TrustMetrics";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense
        fallback={
          <p className="px-6 py-12 text-center text-muted">
            Loading specialists...
          </p>
        }
      >
        <FeaturedDoctors />
      </Suspense>
      <Departments />
      <HowItWorks />
      <TrustMetrics />
      <Testimonials />
    </>
  );
}
