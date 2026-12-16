import React from "react";
import {
  Users,
  ShieldCheck,
  Handshake,
  Compass,
  Clock,
  PenTool,
} from "lucide-react";

const reasons = [
  {
    id: 1,
    icon: Users,
    title: "EXPERIENCED TEAM",
    description:
      "37+ years of hillside experience delivered by a skilled local team who know these hills well.",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "QUALITY ASSURANCE",
    description:
      "Meticulous 300-point quality inspections at every stage of your construction, from foundation to final finishing.",
  },
  {
    id: 3,
    icon: Handshake,
    title: "TRANSPARENCY & TRUST",
    description:
      "Frequent project updates with honest communication at every stage, so you always stay informed.",
  },
  {
    id: 4,
    icon: Compass,
    title: "VASTU-COMPLIANT HOMES",
    description:
      "Carefully planned homes following Vastu principles for harmony and positivity in your everyday family living.",
  },
  {
    id: 5,
    icon: Clock,
    title: "ON-TIME DELIVERY",
    description:
      "A work schedule agreed before construction begins, and reviewed with you regularly.",
  },
  {
    id: 6,
    icon: PenTool,
    title: "PERSONALISED APPROACH",
    description:
      "Every proposal is customised around your plot, lifestyle, and budget, with no unnecessary extras added.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="section-py"
      style={{ backgroundColor: "var(--color-bg-sand)" }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <span className="section-tag d-block">Why Choose us</span>
          {/* Big Title in Bauhaus */}
          <h2 className="section-title mb-3">
            BUILT ON TRUST
            <br />
            <span className="text-orange">CRAFTED WITH CARE</span>
          </h2>
          <p
            className="section-description mx-auto text-center"
            style={{ maxWidth: "720px" }}
          >
            Why families, firms and institutions across Kodaikanal choose our
            construction team for trustworthy and hill-ready building works,
            backed by decades of experience.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="row g-4 g-lg-5 justify-content-center">
          {reasons.map((reason) => {
            const IconComp = reason.icon;
            return (
              <div
                key={reason.id}
                className="col-12 col-md-6 col-lg-4 text-center"
              >
                <div
                  className="p-3 h-100 d-flex flex-column align-items-center"
                  style={{
                    transition: "transform 0.25s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-4px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  {/* Icon */}
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      color: "var(--color-primary-orange)",
                    }}
                  >
                    <IconComp size={42} strokeWidth={1.75} />
                  </div>

                  {/* Title (Standard sans font, NOT Bauhaus) */}
                  <h3
                    className="fw-bold text-uppercase mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "18px",
                      letterSpacing: "0.04em",
                      color: "var(--color-text-dark)",
                    }}
                  >
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="mb-0 text-secondary"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "15px",
                      lineHeight: 1.6,
                      maxWidth: "300px",
                      color: "#4B5563",
                    }}
                  >
                    {reason.description}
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
