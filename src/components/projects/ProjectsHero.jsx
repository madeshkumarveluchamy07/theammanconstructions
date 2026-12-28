import React from 'react';
import projectsHeroImg from '../../assets/project images/Misty Hillside Stone Estate.webp';

/**
 * Full-screen Hero Banner for the Projects page featuring the architectural backdrop,
 * bottom KODAI / EST 1989 stamp, and two-line overview positioned alongside it.
 */
export default function ProjectsHero() {
  return (
    <section
      id="projects-hero"
      className="about-hero-full position-relative overflow-hidden text-white d-flex flex-column justify-content-end"
      style={{
        backgroundColor: '#14181F',
        paddingTop: 'clamp(110px, 15vh, 145px)',
        paddingBottom: 'clamp(36px, 6vh, 56px)',
      }}
    >
      <img
        src={projectsHeroImg}
        alt="Stone hillside villa with clay tile roof built by The Amman Constructions in Kodaikanal"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style={{ objectPosition: 'center center', zIndex: 0 }}
      />
      <div
        aria-hidden="true"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            'linear-gradient(180deg, rgba(14, 18, 23, 0.25) 0%, rgba(14, 18, 23, 0.42) 52%, rgba(14, 18, 23, 0.85) 100%)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Bottom Stamp + Two-Line Portfolio Description */}
      <div className="container-custom position-relative" style={{ zIndex: 1 }}>
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-center justify-content-lg-start gap-3 gap-md-4 mobile-center-content">
          {/* KODAI / EST 1989 Stamp with Vertical Orange Line */}
          <div className="d-inline-flex align-items-center gap-3 flex-shrink-0">
            <span
              aria-hidden="true"
              style={{
                width: '2px',
                height: '58px',
                backgroundColor: 'var(--color-primary-orange)',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            <div className="d-flex flex-column text-start" style={{ lineHeight: 1.45 }}>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  color: '#FFFFFF',
                }}
              >
                KODAI
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  color: 'rgba(255, 255, 255, 0.94)',
                }}
              >
                EST 1989
              </span>
            </div>
          </div>

          {/* Two-Line Description beside EST 1989 */}
          <p
            className="mb-0 text-center text-md-start"
            style={{
              maxWidth: '560px',
              fontSize: 'clamp(0.95rem, 1.35vw, 1.04rem)',
              lineHeight: 1.6,
              fontFamily: 'var(--font-body)',
              color: 'rgba(255, 255, 255, 0.95)',
              textShadow: '0 1px 10px rgba(0, 0, 0, 0.5)',
            }}
          >
            Over 100 completed hillside residences, mountain resorts, heritage restorations, and civil retaining landmarks engineered across Kodaikanal’s ridges since 1989.
          </p>
        </div>
      </div>
    </section>
  );
}
