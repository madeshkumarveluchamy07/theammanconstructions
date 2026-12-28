import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesRibbon from "./components/ServicesRibbon";
import AboutLegacy from "./components/AboutLegacy";
import StatsBanner from "./components/StatsBanner";
import FeaturedProjects from "./components/FeaturedProjects";
import RootedPresence from "./components/RootedPresence";
import WhyChooseUs from "./components/WhyChooseUs";
import HowWeApproach from "./components/HowWeApproach";
import Testimonials from "./components/Testimonials";
import PreFooterNewsletter from "./components/PreFooterNewsletter";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import ServicesPage from "./components/ServicesPage";
import ProjectsPage from "./components/ProjectsPage";
import EntryGate from "./components/EntryGate";

function getPageFromLocation() {
  if (typeof window === "undefined") return "home";
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === "/about" || path.startsWith("/about/") || hash === "#/about") {
    return "about";
  }
  if (
    path === "/contact" ||
    path.startsWith("/contact/") ||
    hash === "#/contact"
  ) {
    return "contact";
  }
  if (
    path === "/services" ||
    path.startsWith("/services/") ||
    path === "/service" ||
    path.startsWith("/service/") ||
    hash === "#/services" ||
    hash === "#/service"
  ) {
    return "services";
  }
  if (
    path === "/projects" ||
    path.startsWith("/projects/") ||
    path === "/project" ||
    path.startsWith("/project/") ||
    hash === "#/projects" ||
    hash === "#/project"
  ) {
    return "projects";
  }
  return "home";
}

export default function App() {
  const [hasEntered, setHasEntered] = useState(
    () => getPageFromLocation() !== "home",
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(
    "Residential Construction",
  );
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      const next = getPageFromLocation();
      if (next !== "home") {
        setHasEntered(true);
      }
      setCurrentPage(next);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const baseUrl = "https://theammanconstructions.com";
    const seoByPage = {
      about: {
        canonical: `${baseUrl}/about`,
        title: "About Us | The Amman Constructions, Kodaikanal",
        description:
          "Meet The Amman Constructions, building homes, institutions and public works in Kodaikanal since 1989. See our story, strengths and FAQs.",
      },
      services: {
        canonical: `${baseUrl}/services`,
        title: "Services | The Amman Constructions, Kodaikanal",
        description:
          "Hillside residential, commercial, institutional, real estate, hospitality, renovation and infrastructure construction in Kodaikanal.",
      },
      projects: {
        canonical: `${baseUrl}/projects`,
        title: "Projects | The Amman Constructions, Kodaikanal",
        description:
          "Explore completed homes, campuses, civic landmarks, roads and infrastructure projects by The Amman Constructions in Kodaikanal.",
      },
      contact: {
        canonical: `${baseUrl}/contact`,
        title: "Contact Us | The Amman Constructions, Kodaikanal",
        description:
          "Connect with The Amman Constructions in Kodaikanal for residential, commercial, institutional and turnkey building consultations.",
      },
      home: {
        canonical: `${baseUrl}/`,
        title: "Construction Company in Kodaikanal | The Amman Constructions",
        description:
          "House, villa, commercial and renovation construction in Kodaikanal. The Amman Constructions, building since 1989. Book a call today.",
      },
    };
    const meta = seoByPage[currentPage] || seoByPage.home;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute("href", meta.canonical);
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute("content", meta.title);
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute("content", meta.description);
    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) ogUrlEl.setAttribute("content", meta.canonical);
  }, [currentPage]);

  useEffect(() => {
    if (!hasEntered || currentPage === "about") return undefined;
    const timer = setTimeout(() => {
      const preloadImg = new Image();
      preloadImg.src = "/assets/about_hero.webp";
    }, 800);
    return () => clearTimeout(timer);
  }, [hasEntered, currentPage]);

  const handleNavigate = useCallback((targetPage, sectionId = null) => {
    const nextUrl =
      targetPage === "about"
        ? "/about"
        : targetPage === "contact"
          ? "/contact"
          : targetPage === "services"
            ? "/services"
            : targetPage === "projects"
              ? "/projects"
              : sectionId
                ? `/#${sectionId}`
                : "/";
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, "", nextUrl);
    }
    setCurrentPage(targetPage);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const handleOpenBooking = (serviceName = "Residential Construction") => {
    setSelectedService(serviceName);
    setModalOpen(true);
  };

  const handleCloseBooking = () => {
    setModalOpen(false);
  };

  const handleEnterSite = useCallback(() => {
    setHasEntered(true);
    setCurrentPage("home");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  if (!hasEntered) {
    return <EntryGate onEnter={handleEnterSite} />;
  }

  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      {/* 1. Shared Header / Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onBookCall={() => handleOpenBooking("Consultation Call")}
      />

      <main className="flex-grow-1">
        {currentPage === "about" ? (
          <AboutPage onBookCall={handleOpenBooking} onNavigate={handleNavigate} />
        ) : currentPage === "contact" ? (
          <ContactPage />
        ) : currentPage === "services" ? (
          <ServicesPage onBookCall={handleOpenBooking} />
        ) : currentPage === "projects" ? (
          <ProjectsPage onBookCall={handleOpenBooking} />
        ) : (
          <>
            {/* 2. Hero Section */}
            <Hero onExplore={() => handleOpenBooking("Hero Enquiry")} />

            {/* 3. Services Ribbon */}
            <ServicesRibbon onSelectService={() => handleNavigate("services")} />

            {/* 4. About Us: Crafting a Legacy */}
            <AboutLegacy onLearnMore={() => handleNavigate("about")} />

            {/* 5. Stats Banner */}
            <StatsBanner />

            {/* 6. Featured Projects */}
            <FeaturedProjects
              onSelectProject={(project) =>
                handleOpenBooking(`Project: ${project.tag}`)
              }
            />

            {/* 7. Our Presence: Rooted in Kodaikanal */}
            <RootedPresence
              onExplorePresence={() => handleNavigate("projects")}
            />

            {/* 8. Why Choose Us: Built on Trust, Crafted with Care */}
            <WhyChooseUs />

            {/* 9. Our Process: How We Approach */}
            <HowWeApproach />

            {/* 10. Reviews */}
            <Testimonials />

            {/* 11. Pre-Footer Mission & Newsletter */}
            <PreFooterNewsletter />
          </>
        )}
      </main>

      {/* 12. Shared Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 13. Interactive Booking Modal */}
      <BookingModal
        isOpen={modalOpen}
        onClose={handleCloseBooking}
        defaultService={selectedService}
      />
    </div>
  );
}
