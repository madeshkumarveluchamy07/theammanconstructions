import React from "react";
import { CheckCircle2 } from "lucide-react";

import residentialImg from "../../assets/project images/Misty Hillside Stone Estate.webp";
import commercialImg from "../../assets/project images/coakers-walk-landmark/05.webp";
import institutionalImg from "../../assets/project images/Modern Administrative Block Facade.webp";
import realEstateImg from "../../assets/project images/Misty Hilltop Terraced Community.webp";
import hospitalityImg from "../../assets/project images/misty-mountain-kodaikanal/06.webp";
import renovationImg from "../../assets/project images/Rustic Stone Cottage in the Forest.webp";
import infrastructureImg from "../../assets/project images/Forest Road Junction Construction.webp";

const divisions = [
  {
    id: "division-01",
    badge: "DIVISION 01 • RESIDENTIAL",
    serviceName: "Residential Construction",
    title: "CUSTOM HILLSIDE HOMES & PRIVATE VILLAS",
    description:
      "Constructing bespoke residences across Attuvampatty, Pambarpuram, Samyuktha Foundation, Wydra, and Ingleby requires foundation systems tailored to steep mountain slopes and exposed rock. Our residential projects feature random-rubble granite and wire-cut brick masonry, stone fireplace chimneys, bay windows, and terracotta clay-tiled pitched roofs built for heavy Kodaikanal rain.",
    image: residentialImg,
    alt: "Dr. Sunny Samuel Residence stone villa with clay tile roof at Samyuktha Foundation, Kodaikanal",
    deliverables: [
      "Split-level & flat-terrace mountain villas",
      "Random-rubble granite & wire-cut brick homes",
      "Bay windows, dormer vents & stone chimneys",
      "Compound walls & stepped perimeter gardens",
    ],
  },
  {
    id: "division-02",
    badge: "DIVISION 02 • COMMERCIAL",
    serviceName: "Commercial Construction",
    title: "VISITOR PAVILIONS, SHOPS & COMMERCIAL SPACES",
    description:
      "Visitor-facing landmarks, restaurants, shops, and mountain offices in Kodaikanal demand deep cliffside anchoring and reliable weather sealing amid fog and peak seasonal footfall. Proven on public viewpoints such as Coaker’s Walk View Deck and civic landmarks, we engineer durable steel-and-concrete pavilions, corrosion-resistant guardrails, and clear-span commercial spaces.",
    image: commercialImg,
    alt: "Cantilevered glass observation deck overlooking the clouds at Coaker's Walk, Kodaikanal",
    deliverables: [
      "Cantilevered cliffside viewing decks",
      "Restaurants, cafés & retail spaces",
      "Offices & customer-facing civic buildings",
      "Heavy-duty guardrails & paved plazas",
    ],
  },
  {
    id: "division-03",
    badge: "DIVISION 03 • INSTITUTIONAL",
    serviceName: "Institutional Buildings",
    title: "ACADEMIC CAMPUSES, HOSTELS & RESEARCH CENTERS",
    description:
      "Trusted for multi-phase institutional complexes including Mother Theresa Women’s University (53,100 Sq.Ft.) and the Indian Institute of Astrophysics at Observatory, we build academic administration blocks, multi-storey hostels, sunlit science laboratories, and indoor sports stadiums adapted to undulating campus terrain.",
    image: institutionalImg,
    alt: "Administrative block at Mother Theresa Women's University campus in Attuvampatty, Kodaikanal",
    deliverables: [
      "University administration & academic blocks",
      "Multi-level student hostel complexes",
      "Science labs, skylights & research wings",
      "Indoor sports stadiums & spectator galleries",
    ],
  },
  {
    id: "division-04",
    badge: "DIVISION 04 • REAL ESTATE & DEVELOPMENT",
    serviceName: "Turnkey Solutions",
    title: "MASTERPLANNED HILL ESTATES & TURNKEY COMMUNITIES",
    description:
      "Proven at landmark scale across the 92,850 Sq.Ft. Misty Mountain residential community in Naidupuram (85 apartments, cottages, and individual villas spanning 36 buildings), our real estate development team handles contour layouts, internal road grading, retaining walls, municipality and collectorate approvals, and phased turnkey delivery.",
    image: realEstateImg,
    alt: "Misty Mountain terraced residential community across 36 buildings in Naidupuram, Kodaikanal",
    deliverables: [
      "Multi-building terraced villa & flat layouts",
      "100% municipality & collectorate approvals",
      "Internal paved roads & stormwater drainage",
      "Contour-stepped stone retaining embankments",
    ],
  },
  {
    id: "division-05",
    badge: "DIVISION 05 • HOSPITALITY",
    serviceName: "Resorts & Hospitality",
    title: "RESORT COTTAGES, GUEST HOUSES & RETREATS",
    description:
      "Creating warm mountain guest cottages, scientists’ guest houses, central restaurants, and serene hillside retreats across Kodaikanal. Backed by our hospitality and cottage builds at Misty Mountain and Observatory, we combine chiseled granite piers, timber joinery, skylight corridors, and valley-facing decks that keep guests comfortable year-round.",
    image: hospitalityImg,
    alt: "Hillside stone cottage with tiled chimney and stepped garden at Misty Mountain, Kodaikanal",
    deliverables: [
      "Independent resort cottages & villa suites",
      "Guest houses & visiting residence blocks",
      "Central dining halls & lounge spaces",
      "Stepped garden walkways & valley sit-outs",
    ],
  },
  {
    id: "division-06",
    badge: "DIVISION 06 • RENOVATION",
    serviceName: "Renovation & Remodeling",
    title: "HERITAGE BUNGALOW UPGRADES & STRUCTURAL REMODELING",
    description:
      "Classic granite cottages and older brick bungalows in Kodaikanal face mortar wear, damp seepage, and roof aging through decades of mountain monsoons. Drawing on decades of stone and teak craftsmanship exemplified by residences at Ingleby and Wydra, we restore random-rubble walls, clay-tile roofs, and timber joinery while modernizing interiors and waterproofing.",
    image: renovationImg,
    alt: "Granite and teak heritage bungalow craftsmanship with bay windows and clay tile roof at Ingleby, Kodaikanal",
    deliverables: [
      "Granite repointing & damp-proofing systems",
      "Mangalore clay-tile roof restoration",
      "Teak window, truss & fascia refurbishment",
      "Modern kitchen, plumbing & interior upgrades",
    ],
  },
  {
    id: "division-07",
    badge: "DIVISION 07 • INFRASTRUCTURE",
    serviceName: "Infrastructure Development",
    title: "ROADS, BRIDGES, CIVIC LANDMARKS & DRAINAGE",
    description:
      "Lasting hillside projects depend on sound ground and civil engineering. Proven across bitumen estate roads at Misty Mountain and IIA Campus, the Kallakinaru structural steel stream bridge in Thandigudi, Silver Cascade’s highway entrance archway, and Moonjikal Municipal Gallery embankments, we deliver roads, bridges, retaining walls, and monsoon drainage built to last.",
    image: infrastructureImg,
    alt: "Bitumen roadwork with heavy-duty steel storm cross-drainage grate at Kodaikanal campus junction",
    deliverables: [
      "Bitumen estate roads & cross-drainage grates",
      "Random-rubble & reinforced retaining walls",
      "Structural steel stream bridges & abutments",
      "Civic archways, culverts & slope stabilization",
    ],
  },
];

/**
 * "IN-DEPTH HILLSIDE METHODOLOGIES / ARCHITECTURAL SCOPE & EXECUTION DETAILS"
 * 7 alternating showcase cards with deliverables and dual CTAs.
 */
export default function ServicesDivisions({ onEstimate }) {
  return (
    <section
      id="services-divisions"
      className="section-py"
      style={{ backgroundColor: "var(--color-bg-sand)" }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">
              In-Depth Hillside Methodologies
            </span>
            <span
              aria-hidden="true"
              style={{
                width: "32px",
                height: "2px",
                backgroundColor: "var(--color-primary-orange)",
                marginTop: "6px",
              }}
            />
          </div>

          <h2 className="section-title mb-3">
            ARCHITECTURAL SCOPE &amp;{" "}
            <span className="text-orange">EXECUTION DETAILS</span>
          </h2>

          <p
            className="section-description mx-auto text-center"
            style={{ maxWidth: "640px" }}
          >
            Discover how each division addresses slope stability, temperature
            insulation, and high-altitude building regulations.
          </p>
        </div>

        {/* 7 Overlapping Sticky Division Cards */}
        <div className="services-stack-list">
          {divisions.map((divItem, index) => {
            const isImageLeft = index % 2 === 0;
            const isLast = index === divisions.length - 1;
            return (
              <React.Fragment key={divItem.id}>
                {/* Non-sticky anchor preserves true scroll position for EXPLORE DETAILS links */}
                <span
                  id={divItem.id}
                  className="services-stack-anchor"
                  aria-hidden="true"
                />

                <div
                  className={`services-stack-card${isLast ? " is-last" : ""}`}
                  style={{
                    zIndex: index + 1,
                  }}
                >
                  <div className="row g-3 g-lg-5 align-items-center">
                    {/* Image Column */}
                    <div
                      className={`col-12 col-lg-6 ${isImageLeft ? "order-lg-1" : "order-lg-2"}`}
                    >
                      <div
                        className="overflow-hidden mx-auto"
                        style={{
                          borderRadius: "4px",
                          boxShadow: "0 10px 26px rgba(20, 24, 31, 0.08)",
                        }}
                      >
                        <img
                          src={divItem.image}
                          alt={divItem.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-100 d-block services-division-img"
                          style={{
                            transition: "transform 0.45s ease",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.transform = "scale(1.03)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.transform = "scale(1)")
                          }
                        />
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`col-12 col-lg-6 mobile-center-content text-center text-lg-start ${
                        isImageLeft ? "order-lg-2" : "order-lg-1"
                      }`}
                    >
                      <div className={isImageLeft ? "ps-lg-2" : "pe-lg-2"}>
                        {/* Division Pill Tag */}
                        <span
                          className="d-inline-block text-uppercase fw-bold px-3 py-1 rounded-1 mb-2 mb-lg-3"
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "10.5px",
                            letterSpacing: "0.08em",
                            backgroundColor: "rgba(252, 63, 4, 0.08)",
                            color: "var(--color-primary-orange)",
                          }}
                        >
                          {divItem.badge}
                        </span>

                        {/* Division Title */}
                        <h3
                          className="fw-bold text-uppercase mb-2 mb-lg-3"
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "clamp(1.12rem, 1.9vw, 1.55rem)",
                            lineHeight: 1.28,
                            color: "#111827",
                          }}
                        >
                          {divItem.title}
                        </h3>

                        {/* Division Description */}
                        <p
                          className="mb-3 mb-lg-4 mx-auto mx-lg-0 services-division-desc"
                          style={{
                            fontFamily: "var(--font-body)",
                            color: "#4B5563",
                          }}
                        >
                          {divItem.description}
                        </p>

                        {/* Deliverables Grid */}
                        <div className="mb-3 mb-lg-4">
                          <span
                            className="d-block text-uppercase fw-bold mb-2"
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "11px",
                              letterSpacing: "0.07em",
                              color: "#111827",
                            }}
                          >
                            WHAT WE BUILD &amp; DELIVER:
                          </span>

                          <div className="row g-2 text-center text-lg-start">
                            {divItem.deliverables.map((feat, idx) => (
                              <div key={idx} className="col-12 col-sm-6">
                                <div className="d-flex align-items-center align-items-lg-start justify-content-center justify-content-lg-start gap-2">
                                  <CheckCircle2
                                    size={15}
                                    color="#FC3F04"
                                    className="flex-shrink-0"
                                    style={{ marginTop: "2px" }}
                                  />
                                  <span
                                    style={{
                                      fontFamily: "var(--font-body)",
                                      fontSize: "13px",
                                      lineHeight: 1.4,
                                      color: "#374151",
                                    }}
                                  >
                                    {feat}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Single CTA Button */}
                        <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              onEstimate && onEstimate(divItem.serviceName)
                            }
                            className="btn-brand-orange text-uppercase"
                            style={{
                              padding: "10px 22px",
                              borderRadius: "4px",
                              fontSize: "11.5px",
                              letterSpacing: "0.07em",
                            }}
                          >
                            GET AN ESTIMATE
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
