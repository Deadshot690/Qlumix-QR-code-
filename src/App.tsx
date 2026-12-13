import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { LandingPage } from "@/pages/LandingPage";
import { BusinessCardPage } from "@/pages/BusinessCardPage";
import { ExhibitionRegistrationPage } from "@/pages/ExhibitionRegistrationPage";
import { SITE_CONFIG } from "@/config/siteConfig";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path={SITE_CONFIG.routes.home} element={<LandingPage />} />
          <Route path={SITE_CONFIG.routes.businessCard} element={<BusinessCardPage />} />
          <Route path={SITE_CONFIG.routes.businessCardLegacy} element={<BusinessCardPage />} />
          <Route
            path={SITE_CONFIG.routes.exhibitionRegistration}
            element={<ExhibitionRegistrationPage />}
          />
          <Route path="*" element={<Navigate to={SITE_CONFIG.routes.home} replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
