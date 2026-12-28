import React from 'react';
import aboutPrimaryImg from '../../assets/project images/Misty_mountains/Misty Mountain Townhouse Estate.webp';
import aboutInsetOneImg from '../../assets/project images/Mother_thresa_womens_university/Administrative Block and Landscaped Grounds.webp';
import aboutInsetTwoImg from '../../assets/project images/Stone House Entrance Among Forested Hills.webp';

/**
 * "Who we are" split section with narrative copy on the left and a large
 * orange-bordered circular landscape collage with two circular insets on the right.
 */
export default function AboutWhoWeAre({ onViewMore }) {
  return (
    <section
      id="who-we-are"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        <div className="row align-items-center g-5">
          {/* Left Column: Narrative Content */}
          <div className="col-12 col-lg-6 mobile-center-content text-center text-lg-start">
            <div className="pe-lg-4">
              <span className="section-tag with-line">Who we are</span>

              <h2 className="section-title mb-4">
                LOCAL HANDS,<br />
                <span className="text-orange">HILL KNOW-HOW</span>
              </h2>

              <p
                className="section-description mb-4 pb-2 mx-auto mx-lg-0"
                style={{
                  color: '#374151',
                  fontSize: '15.5px',
                  lineHeight: 1.75,
                }}
              >
                We are contractors, engineers and architects working from our office on Observatory Road, Kodaikanal. Being close to our sites helps us understand narrow access roads, sloping plots, mist and heavy rain before they become problems. You deal with a local team that can visit your land, listen to your plans and explain each step in simple terms.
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
                  View Our Services
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Circular Collage with Dual Circular Insets */}
          <div className="col-12 col-lg-6 d-flex justify-content-center justify-content-lg-end">
            <div className="about-circle-collage position-relative">
              {/* Primary Large Circle */}
              <div
                className="w-100 rounded-circle overflow-hidden"
                style={{
                  aspectRatio: '1 / 1',
                  border: '3px solid var(--color-primary-orange)',
                  boxShadow: '0 16px 36px rgba(20, 24, 31, 0.12)',
                }}
              >
                <img
                  src={aboutPrimaryImg}
                  alt="Misty Mountain homes in Naidupuram, Kodaikanal"
                  loading="lazy"
                  decoding="async"
                  className="w-100 h-100 object-fit-cover d-block"
                />
              </div>

              {/* Top-Right Circular Inset */}
              <div
                className="about-circle-inset-top position-absolute rounded-circle overflow-hidden"
                style={{
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 10px 24px rgba(20, 24, 31, 0.18)',
                }}
              >
                <img
                  src={aboutInsetOneImg}
                  alt="Mother Theresa Women's University Administrative Block"
                  loading="lazy"
                  decoding="async"
                  className="w-100 h-100 object-fit-cover d-block"
                />
              </div>

              {/* Bottom-Right Circular Inset */}
              <div
                className="about-circle-inset-bottom position-absolute rounded-circle overflow-hidden"
                style={{
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 10px 24px rgba(20, 24, 31, 0.18)',
                }}
              >
                <img
                  src={aboutInsetTwoImg}
                  alt="Granite hillside residence in Attuvampatty, Kodaikanal"
                  loading="lazy"
                  decoding="async"
                  className="w-100 h-100 object-fit-cover d-block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
