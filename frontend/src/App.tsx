import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ComingSoonPage from "./pages/ComingSoonPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import WhatWeDoPage from "./pages/WhatWeDoPage";
import ContactPage from "./pages/Contactpage";
import TakeActionPage from "./pages/Takeactionpage";
import OurImpactPage from "./pages/OurImpactPage";
import OurSupportersPage from "./pages/OurSupportersPage";
import WhoWeArePage from "./pages/WhoWeArePage";

// Scroll to the top on page change, or to #section when the link has a hash.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/what-we-do" element={<WhatWeDoPage />} />
          <Route path="/who-we-are" element={<WhoWeArePage title="Who We Are" />} />
          <Route path="/impact" element={<OurImpactPage title="Impact" />} />
          <Route path="/our-supporters" element={<TakeActionPage />} />
          <Route path="/donate" element={<ComingSoonPage title="Donate" />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/our-supporters" element={<OurSupportersPage title="Our Supporters" />} />
          <Route path="/take-action" element={<TakeActionPage />} />
          <Route path="/contact" element={<ContactPage />} />

        </Routes>
      </main>
      <Footer />
    </>
  );
}
