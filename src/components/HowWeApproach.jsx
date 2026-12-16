import React, { useState, useEffect, useRef } from "react";
import { Home, PenTool, HardHat, ClipboardCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Planning",
    icon: Home,
    description:
      "We examine your needs and site conditions, then prepare a detailed and practical plan for your Kodaikanal project.",
  },
  {
    step: "02",
    title: "Design",
    icon: PenTool,
    description:
      "We develop functional, attractive and hill-friendly designs that match your lifestyle, plot and budget.",
  },
  {
    step: "03",
    title: "Construction",
    icon: HardHat,
    description:
      "Skilled local teams bring your design to life with quality materials, accuracy and timely delivery on site.",
  },
  {
    step: "04",
    title: "Handover",
    icon: ClipboardCheck,
    description:
      "We carefully verify every finished detail with you and hand over your completed Kodaikanal building.",
  },
];

/**
 * "HOW WE APPROACH" section with a full-width animated horizontal filling flowchart
 * on desktop (>= 992px) and a centered animated vertical flow on mobile/tablet (< 992px).
 */
export default function HowWeApproach() {
  const [isAnimated, setIsAnimated] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const sectionRef = useRef(null);
  const timersRef = useRef([]);

  const runSequence = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    setIsAnimated(false);
    setActiveStep(-1);

    timersRef.current.push(
      setTimeout(() => {
        setIsAnimated(true);
        setActiveStep(0);
      }, 60),
      setTimeout(() => setActiveStep(1), 1650),
      setTimeout(() => setActiveStep(2), 3150),
      setTimeout(() => setActiveStep(3), 4650),
    );
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          runSequence();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const fallback = setTimeout(() => {
      setIsAnimated((prev) => {
        if (!prev) runSequence();
        return true;
      });
    }, 900);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="position-relative overflow-hidden"
      style={{
        backgroundImage: `url('/assets/process-bg.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        paddingTop: "clamp(56px, 7vw, 84px)",
        paddingBottom: "clamp(56px, 7vw, 84px)",
      }}
    >
      {/* Subtle lower readability wash over mountain ridges while preserving sunrise atmosphere */}
      <div
        aria-hidden="true"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(180deg, rgba(251, 241, 230, 0.05) 0%, rgba(251, 241, 230, 0.28) 52%, rgba(251, 241, 230, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-custom position-relative z-1">
        {/* Section Header */}
        <div
          className="mb-4 mb-lg-5 mobile-center-content text-center text-lg-start"
          style={{ maxWidth: "640px" }}
        >
          <span className="section-tag with-line">our Process</span>
          <h2 className="section-title mb-3">
            HOW WE <span className="text-orange">BUILD</span>
          </h2>
          <p
            className="section-description mx-auto mx-lg-0"
            style={{ color: "#2D3748" }}
          >
            Our four-stage process supports every Kodaikanal residence and
            commercial building from initial site inspection to final handover.
          </p>
        </div>

        {/* ── DESKTOP VIEW (>= 992px): Full-Width Animated Horizontal Flowchart ── */}
        <div
          className="d-none d-lg-block position-relative mt-4 w-100 how-flow-desktop"
          onClick={runSequence}
          title="Click to replay process flow animation"
          style={{ cursor: "pointer" }}
        >
          {/* Node Medallions & Connecting Wave Curves */}
          <div className="position-relative w-100 how-flow-track-wrap">
            {/* Curved Wave Connectors aligned to 4 equal column centers */}
            <svg
              className="how-flow-svg"
              viewBox="0 0 1200 124"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Segment 1 -> 2 (Arches UP) */}
              <path
                d="M 142 62 C 232 4, 358 4, 448 62"
                className="how-flow-wave-base"
              />
              <path
                d="M 142 62 C 232 4, 358 4, 448 62"
                pathLength="1"
                className={`how-flow-wave-fill how-flow-wave-1${isAnimated ? " is-filled" : ""}`}
              />

              {/* Segment 2 -> 3 (Dips DOWN) */}
              <path
                d="M 448 62 C 538 120, 662 120, 752 62"
                className="how-flow-wave-base"
              />
              <path
                d="M 448 62 C 538 120, 662 120, 752 62"
                pathLength="1"
                className={`how-flow-wave-fill how-flow-wave-2${isAnimated ? " is-filled" : ""}`}
              />

              {/* Segment 3 -> 4 (Arches UP) */}
              <path
                d="M 752 62 C 842 4, 968 4, 1058 62"
                className="how-flow-wave-base"
              />
              <path
                d="M 752 62 C 842 4, 968 4, 1058 62"
                pathLength="1"
                className={`how-flow-wave-fill how-flow-wave-3${isAnimated ? " is-filled" : ""}`}
              />
            </svg>

            {/* 4 Equal-Width Flowchart Columns covering 100% width */}
            <div className="how-flow-grid">
              {steps.map((item, idx) => {
                const IconComp = item.icon;
                const isLit = activeStep >= idx;
                return (
                  <div
                    key={item.step}
                    className={`how-flow-col d-flex flex-column align-items-center text-center${
                      isLit ? " is-lit" : ""
                    }`}
                  >
                    {/* Circular Node */}
                    <div className="how-flow-node-stack">
                      <div className="how-flow-circle">
                        <IconComp size={36} strokeWidth={1.85} />
                      </div>
                    </div>

                    {/* Step Text */}
                    <div className="how-flow-copy">
                      <h3 className="how-flow-title">{item.title}</h3>
                      <p className="how-flow-desc">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── MOBILE / TABLET VIEW (< 992px): Centered Animated Vertical Flowchart ── */}
        <div
          className="d-lg-none mt-4 mx-auto"
          style={{ maxWidth: "460px" }}
          onClick={runSequence}
        >
          <div className="d-flex flex-column align-items-center">
            {steps.map((item, idx) => {
              const IconComp = item.icon;
              const isLit = activeStep >= idx;
              const isLast = idx === steps.length - 1;
              return (
                <React.Fragment key={item.step}>
                  <div
                    className={`how-flow-mobile-card w-100 text-center mobile-center-content${
                      isLit ? " is-lit" : ""
                    }`}
                  >
                    <div className="how-flow-circle how-flow-circle--sm mx-auto mb-3">
                      <IconComp size={28} strokeWidth={1.85} />
                    </div>
                    <span className="how-flow-step-pill d-inline-block mb-2">
                      STEP {item.step}
                    </span>
                    <h3 className="how-flow-title mb-2">{item.title}</h3>
                    <p className="how-flow-desc mx-auto mb-0">
                      {item.description}
                    </p>
                  </div>

                  {!isLast && (
                    <div className="how-flow-v-connector" aria-hidden="true">
                      <span className="how-flow-v-base" />
                      <span
                        className={`how-flow-v-fill${isAnimated ? " is-filled" : ""}`}
                        style={{ transitionDelay: `${idx * 1.5 + 0.25}s` }}
                      />
                      <span
                        className={`how-flow-v-dot${activeStep > idx ? " is-lit" : ""}`}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
