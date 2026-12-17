import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import FeaturedDoctors from "@/components/home/FeaturedDoctors";
import Departments from "@/components/home/Departments";
import HowItWorks from "@/components/home/HowItWorks";
import TrustMetrics from "@/components/home/TrustMetrics";

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense
        fallback={<p className="p-6 text-center">Loading specialists...</p>}
      >
        <FeaturedDoctors />
      </Suspense>
      <Departments />
      <HowItWorks />
      <TrustMetrics />
    </>
  );
}
