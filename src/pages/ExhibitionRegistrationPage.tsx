import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { PolymerBackground } from "@/components/landing/PolymerBackground";
import { RegistrationHero } from "@/components/exhibition/RegistrationHero";
import { RegistrationCTA } from "@/components/exhibition/RegistrationCTA";
import { BUSINESS_PROFILE } from "@/config/businessProfile";

export function ExhibitionRegistrationPage() {
  useEffect(() => {
    document.title = `Exhibition Registration — ${BUSINESS_PROFILE.companyName}`;
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-[#FFFFFF] text-[#182B3D]">
      <Header showBackToHome descriptor="EXHIBITION REGISTRATION" />

      <main className="relative flex flex-1 items-center overflow-hidden py-8 sm:py-14">
        <PolymerBackground />

        <PageTransition className="relative mx-auto w-full max-w-xl px-4 sm:px-6">
          <section
            aria-label="Exhibition Registration Portal"
            className="rounded-2xl border border-[#DCE3EA] bg-[#FFFFFF] p-6 shadow-[0_14px_38px_-18px_rgba(16,43,76,0.16)] sm:p-9"
          >
            <RegistrationHero />
            <RegistrationCTA />
          </section>
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
