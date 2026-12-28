import React from "react";

export default function RootedPresence({ onExplorePresence }) {
  return (
    <section
      id="presence"
      className="position-relative overflow-hidden"
      style={{
        backgroundImage: `url('/assets/mountain_back.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        padding: "clamp(56px, 7vw, 90px) 0",
      }}
    >
      {/* Subtle warm wash overlay preserving dark typography readability over mountain slopes */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(180deg, rgba(251, 241, 230, 0.55) 0%, rgba(251, 241, 230, 0.44) 50%, rgba(251, 241, 230, 0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-custom position-relative z-1">
        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Column: 3D Kodaikanal Map Cutout with Pins */}
          <div className="col-12 col-lg-6 text-center text-lg-start">
            <div
              className="position-relative d-inline-block"
              style={{
                maxWidth: "640px",
                width: "100%",
              }}
            >
              <img
                src="/assets/kodai-map-cutout.webp"
                alt="Map of Kodaikanal showing Amman Constructions presence across key landmarks"
                className="img-fluid d-block mx-auto"
                style={{
                  maxHeight: "520px",
                  width: "auto",
                  filter: "drop-shadow(0 14px 28px rgba(0, 0, 0, 0.22))",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.02)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="col-12 col-lg-6 mobile-center-content text-center text-lg-start">
            <div className="ps-lg-3">
              <span className="section-tag with-line">OUR PRESENCE</span>

              {/* Big Title in Bauhaus */}
              <h2 className="section-title mb-4">
                ROOTED IN
                <br />
                <span className="text-orange">KODAIKANAL</span>
              </h2>

              <p
                className="section-description mb-4 pb-2 mx-auto mx-lg-0"
                style={{
                  color: "#2D3748",
                  fontSize: "16px",
                  lineHeight: 1.75,
                  fontFamily: "var(--font-body)",
                }}
              >
                We have built across Kodaikanal, including Naidupuram,
                Attuvampatty, Pambarpuram, Wydra, Moonjikal and Coakers Walk.
                From family homes to institutional buildings, our local
                experience helps us plan for steep plots, heavy rain and cool
                hill weather.
              </p>

              <div className="btn-wrapper d-flex justify-content-center justify-content-lg-start">
                <button
                  type="button"
                  onClick={onExplorePresence}
                  className="btn-brand-orange"
                  style={{
                    padding: "12px 34px",
                    borderRadius: "6px",
                    fontSize: "16px",
                    letterSpacing: "0.02em",
                    boxShadow: "0 4px 16px rgba(252, 63, 4, 0.3)",
                  }}
                >
                  View Our Work
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
