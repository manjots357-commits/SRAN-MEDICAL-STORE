"use client";

import { Suspense, lazy } from "react";
import { ScrollScene } from "@/components/sections/ScrollScene";

const LoadingScreen = lazy(() =>
  import("@/components/ui/LoadingScreen").then((mod) => ({
    default: mod.LoadingScreen,
  }))
);
const Navbar = lazy(() =>
  import("@/components/sections/Navbar").then((mod) => ({
    default: mod.Navbar,
  }))
);
const HeroSection = lazy(() =>
  import("@/components/sections/Hero3D").then((mod) => ({
    default: mod.HeroSection,
  }))
);
const WhySranSection = lazy(() =>
  import("@/components/sections/WhySran").then((mod) => ({
    default: mod.TrustQualitySection,
  }))
);
const MedicineSearchSection = lazy(() =>
  import("@/components/sections/MedicineSearch").then((mod) => ({
    default: mod.MedicineSearchSection,
  }))
);
const PrescriptionUploadSection = lazy(() =>
  import("@/components/sections/PrescriptionUpload").then((mod) => ({
    default: mod.PrescriptionUploadSection,
  }))
);
const ReviewsSection = lazy(() =>
  import("@/components/sections/Reviews").then((mod) => ({
    default: mod.ReviewsSection,
  }))
);
const GallerySection = lazy(() =>
  import("@/components/sections/Gallery").then((mod) => ({
    default: mod.GallerySection,
  }))
);
const LocationHoursSection = lazy(() =>
  import("@/components/sections/LocationHours").then((mod) => ({
    default: mod.LocationHoursSection,
  }))
);
const Footer = lazy(() =>
  import("@/components/sections/Footer").then((mod) => ({
    default: mod.Footer,
  }))
);

function SectionSkeleton() {
  return (
    <div className="relative py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="h-16 bg-white/5 rounded mb-8 w-2/3 mx-auto animate-pulse" />
        <div className="h-6 bg-white/5 rounded mb-20 w-1/2 mx-auto animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-80 bg-white/5 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <LoadingScreen />
      </Suspense>

      <Suspense fallback={null}>
        <Navbar />
      </Suspense>

      {/* Fixed cinematic 3D background */}
      <ScrollScene />

      {/* Scrollable foreground content */}
      <div id="scroll-root" className="relative z-10">
        <main>
          <Suspense fallback={<SectionSkeleton />}>
            <HeroSection />
          </Suspense>

          <Suspense fallback={<SectionSkeleton />}>
            <WhySranSection />
          </Suspense>

          <Suspense fallback={<SectionSkeleton />}>
            <MedicineSearchSection />
          </Suspense>

          <Suspense fallback={<SectionSkeleton />}>
            <PrescriptionUploadSection />
          </Suspense>

          <Suspense fallback={<SectionSkeleton />}>
            <ReviewsSection />
          </Suspense>

          <Suspense fallback={<SectionSkeleton />}>
            <GallerySection />
          </Suspense>

          <Suspense fallback={<SectionSkeleton />}>
            <LocationHoursSection />
          </Suspense>
        </main>

        <Suspense fallback={<div className="h-96 bg-black" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}