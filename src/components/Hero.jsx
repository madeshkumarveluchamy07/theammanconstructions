import React from "react";
import heroAdminBlockImg from "../assets/project images/Mother_thresa_womens_university/Administrative Block and Landscaped Grounds.webp";

export default function Hero({ onExplore }) {
  return (
    <section
      id="home"
      className="about-hero-full position-relative overflow-hidden text-white d-flex flex-column justify-content-between"
      style={{
        backgroundColor: "#14181F",
        paddingTop: "clamp(110px, 15vh, 145px)",
        paddingBottom: "clamp(36px, 6vh, 56px)",
      }}
    >
      <img
        src={heroAdminBlockImg}
        alt="Mother Theresa Women's University Administrative Block built by The Amman Constructions"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style={{ objectPosition: "center center", zIndex: 0 }}
      />
      <div
        aria-hidden="true"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(90deg, rgba(14, 18, 23, 0.82) 0%, rgba(14, 18, 23, 0.58) 46%, rgba(14, 18, 23, 0.22) 100%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div className="container-custom position-relative flex-grow-1 d-flex flex-column justify-content-center my-auto" style={{ zIndex: 1 }}>
        <div className="row">
          <div className="col-12 col-lg-8 col-xl-7 mobile-center-content text-center text-lg-start">
            {/* Small Top Badge */}
            <div className="mb-3 mb-md-4 d-flex justify-content-center justify-content-lg-start">
              <span
                className="d-inline-flex align-items-center px-3 py-1 rounded-1"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(11px, 1.8vw, 15px)",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                BUILT ON TRUST, ROOTED IN KODAI
              </span>
            </div>

            {/* Main Headline with Bauhaus Font for Big Title */}
            <h1
              className="section-title text-uppercase mb-3 mb-md-4"
              style={{
                fontFamily: "var(--font-bauhaus)",
                fontSize: "clamp(2.4rem, 4.8vw, 3.375rem)",
                lineHeight: 1.12,
                letterSpacing: "0.02em",
                textShadow: "0 2px 14px rgba(0,0,0,0.45)",
                color: "#FFFFFF",
              }}
            >
              BEST CONSTRUCTION
              <br />
              <span style={{ color: "var(--color-primary-orange)" }}>
                COMPANY IN KODAIKANAL
              </span>
            </h1>

            {/* Subtitle / Intro text with clean body font */}
            <p
              className="mb-4 mb-lg-5 mx-auto mx-lg-0"
              style={{
                maxWidth: "560px",
                fontSize: "clamp(1rem, 1.6vw, 1.125rem)",
                lineHeight: 1.7,
                fontFamily: "var(--font-body)",
                color: "rgba(255, 255, 255, 0.9)",
              }}
            >
              Spaces for a better tomorrow. The Amman Constructions has been
              building homes, villas and commercial spaces in the hills of
              Kodaikanal since 1989.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Stamp Badge (KODAI / EST 1989) */}
      <div className="container-custom position-relative mt-2 d-flex justify-content-center justify-content-lg-start" style={{ zIndex: 1 }}>
        <div className="d-inline-flex align-items-center">
          <div
            className="d-flex flex-column align-items-center justify-content-center text-center rounded-circle"
            style={{
              width: "92px",
              height: "92px",
              border: "2px solid rgba(252, 63, 4, 0.95)",
              backgroundColor: "rgba(20, 24, 31, 0.55)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.35)",
              color: "#FFFFFF",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                color: "var(--color-primary-orange)",
              }}
            >
              KODAI
            </span>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "rgba(255, 255, 255, 0.95)",
                marginTop: "1px",
              }}
            >
              EST 1989
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
