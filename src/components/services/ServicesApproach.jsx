import React from 'react';

const phases = [
  {
    number: '01',
    tag: 'PHASE 01 • ~2–3 WEEKS',
    title: 'PLANNING &\nCONTOUR SURVEY',
    description:
      'Site visit, contour survey, soil testing, and drainage study before any design work begins.',
  },
  {
    number: '02',
    tag: 'PHASE 02 • ~4–8 WEEKS',
    title: 'DESIGN & SANCTIONS',
    description:
      'Vastu-friendly plans, sunlight and ventilation planning, and help with all municipal and HACA approvals.',
  },
  {
    number: '03',
    tag: 'PHASE 03 • ~9–15 MONTHS',
    title: 'HEAVY\nCONSTRUCTION',
    description:
      'Foundations, retaining walls, structural framing, stone masonry, roofing, and weatherproof finishing by local teams.',
  },
  {
    number: '04',
    tag: 'PHASE 04 • ~2–4 WEEKS',
    title: 'HANDOVER &\nWARRANTY',
    description:
      'Final 300-point quality inspection, electrical and plumbing checks, completion documents, and a year of defect liability period after handover.',
  },
];

/**
 * "SYSTEMATIC EXECUTION / HOW WE APPROACH" 4-phase process cards.
 */
export default function ServicesApproach() {
  return (
    <section
      id="services-approach"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Systematic Execution</span>
            <span
              aria-hidden="true"
              style={{
                width: '32px',
                height: '2px',
                backgroundColor: 'var(--color-primary-orange)',
                marginTop: '6px',
              }}
            />
          </div>

          <h2 className="section-title mb-3">
            HOW WE <span className="text-orange">APPROACH</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '620px' }}>
            Hillside construction needs careful planning. Each stage is guided by Kodaikanal&apos;s local soil, slope and weather conditions.
          </p>
        </div>

        {/* 4 White Phase Cards */}
        <div className="row g-4 align-items-stretch">
          {phases.map((phase) => (
            <div key={phase.number} className="col-12 col-sm-6 col-lg-3">
              <div
                className="bg-white h-100 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                style={{
                  borderRadius: '6px',
                  padding: '28px 24px',
                  boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                }}
              >
                {/* Number Badge */}
                <div
                  className="d-flex align-items-center justify-content-center fw-bold mb-4"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(252, 63, 4, 0.08)',
                    color: 'var(--color-primary-orange)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '18px',
                  }}
                >
                  {phase.number}
                </div>

                {/* Phase Tag */}
                <span
                  className="d-block text-uppercase fw-semibold mb-2"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '11px',
                    letterSpacing: '0.07em',
                    color: '#6B7280',
                  }}
                >
                  {phase.tag}
                </span>

                {/* Phase Title */}
                <h3
                  className="fw-bold text-uppercase mb-3"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '17px',
                    lineHeight: 1.32,
                    color: '#111827',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {phase.title}
                </h3>

                {/* Phase Description */}
                <p
                  className="mb-0"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '13.5px',
                    lineHeight: 1.68,
                    color: '#4B5563',
                  }}
                >
                  {phase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
