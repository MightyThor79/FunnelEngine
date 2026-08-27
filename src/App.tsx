import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { SectionNav } from "./components/SectionNav";
import { MasterPage } from "./pages/Master";
import { HookPage } from "./pages/Hook";
import { StoryPage } from "./pages/Story";
import { OfferPage } from "./pages/Offer";
import { EmailsPage } from "./pages/Emails";
import { MobilePage } from "./pages/Mobile";
import { FunnelDataProvider } from "./lib/FunnelData";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <FunnelDataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <SectionNav />
        <Routes>
          <Route path="/" element={<MasterPage />} />
          <Route path="/hook" element={<HookPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/offer" element={<OfferPage />} />
          <Route path="/emails" element={<EmailsPage />} />
          <Route path="/mobile" element={<MobilePage />} />
        </Routes>
      </BrowserRouter>
    </FunnelDataProvider>
  );
}
