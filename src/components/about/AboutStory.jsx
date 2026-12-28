import React from 'react';
import aboutStoryImg from '../../assets/project images/Misty_mountains/Rustic Stone Cottage in Misty Hills.webp';

/**
 * "Our Story" split section featuring a top eyebrow, hillside photograph on the left,
 * and narrative content with action button on the right.
 */
export default function AboutStory({ onViewMore }) {
  return (
    <section
      id="our-story"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Top Tag */}
        <div className="mb-4 mb-lg-5 mobile-center-content text-center text-lg-start">
          <span className="section-tag with-line">Our Story</span>
        </div>

        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Column: Hillside Photo */}
          <div className="col-12 col-lg-6">
            <div
              className="overflow-hidden mx-auto"
              style={{
                borderRadius: '4px',
                boxShadow: '0 12px 30px rgba(20, 24, 31, 0.1)',
                maxWidth: '580px',
              }}
            >
              <img
                src={aboutStoryImg}
                alt="Misty Mountain stone cottage in Naidupuram, Kodaikanal"
                loading="lazy"
                decoding="async"
                className="img-fluid w-100 d-block"
                style={{
                  aspectRatio: '16 / 11',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="col-12 col-lg-6 mobile-center-content text-center text-lg-start">
            <div className="ps-lg-4">
              <h2 className="section-title mb-4">
                BUILDING KODAIKANAL<br />
                <span className="text-orange">SINCE 1989</span>
              </h2>

              <p
                className="section-description mb-4 pb-2 mx-auto mx-lg-0"
                style={{
                  color: '#374151',
                  fontSize: '15.5px',
                  lineHeight: 1.75,
                }}
              >
                The Amman Constructions was established in 1989 to build strong foundations for tomorrow. Over the years we have built private homes across Kodaikanal and the 85-unit Misty Mountain development in Naidupuram. We have also built blocks for Mother Teresa Women's University and a guest house for the Indian Institute of Astrophysics. Our public works include entrance archways, a view deck at Coakers Walk and a steel bridge at Thandigudi.
              </p>

              <div className="btn-wrapper d-flex justify-content-center justify-content-lg-start">
                <button
                  type="button"
                  onClick={onViewMore}
                  className="btn-brand-orange"
                  style={{
                    padding: '11px 34px',
                    borderRadius: '4px',
                    fontSize: '15px',
                    letterSpacing: '0.02em',
                  }}
                >
                  View Our Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
