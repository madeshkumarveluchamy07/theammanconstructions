import React from 'react';
import {
  ShieldCheck,
  PackageCheck,
  ClipboardCheck,
  Hammer,
  Landmark,
  Cpu,
  PaintRoller,
} from 'lucide-react';

const standards = [
  {
    id: 1,
    icon: ShieldCheck,
    title: 'DURABILITY &\nPERFORMANCE',
    description:
      'Prioritising structural integrity, mountain weather resistance, and long-term performance engineered to endure relentless monsoons and frost cycles.',
  },
  {
    id: 2,
    icon: PackageCheck,
    title: 'MATERIAL SELECTION &\nSOURCING',
    description:
      'Carefully selected, strength-verified cement, reinforcement steel, granite aggregates, and timber suited strictly to project terrain requirements.',
  },
  {
    id: 3,
    icon: ClipboardCheck,
    title: 'QUALITY\nASSURANCE',
    description:
      'Continuous stage-by-stage monitoring of material test standards, mix ratios, and site workmanship throughout every phase of project execution.',
  },
  {
    id: 4,
    icon: Hammer,
    title: 'QUALITY\nCRAFTSMANSHIP',
    description:
      'Skilled masonry and precision carpentry delivered with unwavering attention to structural alignment, tight joinery tolerances, and enduring finish.',
  },
  {
    id: 5,
    icon: Landmark,
    title: 'TRADITIONAL BUILDING\nTECHNIQUES',
    description:
      'Incorporating hand-dressed Palani granite stone masonry, seasoned timber framing, lime mortars, and time-proven regional construction methods.',
  },
  {
    id: 6,
    icon: Cpu,
    title: 'MODERN CONSTRUCTION\nTECHNOLOGY',
    description:
      'Integrating contemporary waterproofing systems, thermally broken glazing, reinforced anchoring, and precision structural engineering practices.',
  },
  {
    id: 7,
    icon: PaintRoller,
    title: 'FINISHING &\nDETAILING',
    description:
      'Maintaining exacting architectural standards across stone and wood flooring, bespoke joinery, moisture-shield plastering, painting, and fixtures.',
  },
];

/**
 * "MOUNTAIN-TOUGHENED STANDARDS / MATERIALS & CRAFTSMANSHIP" 7-card grid (4 top + 3 centered bottom on desktop).
 */
export default function ServicesMaterials() {
  return (
    <section
      id="materials"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Mountain-Toughened Standards</span>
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
            MATERIALS &amp; <span className="text-orange">CRAFTSMANSHIP</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '680px' }}>
            Standard lowland construction practices degrade swiftly under Kodaikanal&apos;s high dampness and seasonal freezing temperatures. Here is how we engineer permanence:
          </p>
        </div>

        {/* 7 White Standard Cards (4 top + 3 centered bottom on lg+) */}
        <div className="row g-4 align-items-stretch justify-content-center">
          {standards.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.id} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="bg-white h-100 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                  style={{
                    borderRadius: '6px',
                    padding: '28px 24px',
                    boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center mb-4"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(252, 63, 4, 0.08)',
                      color: 'var(--color-primary-orange)',
                    }}
                  >
                    <IconComp size={20} strokeWidth={2} />
                  </div>

                  <h3
                    className="fw-bold text-uppercase mb-3"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '16.5px',
                      lineHeight: 1.32,
                      color: '#111827',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="mb-0"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '13.5px',
                      lineHeight: 1.68,
                      color: '#4B5563',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
