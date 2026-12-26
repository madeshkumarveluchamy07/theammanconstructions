import React, { useEffect, useState, useRef } from 'react';
import {
  X,
  MapPin,
  Maximize2,
  Mountain,
  Clock,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

/**
 * Clean architectural case study modal launched from Spotlight or Portfolio Grid cards.
 */
export default function ProjectDetailModal({ project, onClose, onBookSimilar }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const touchStartX = useRef(null);

  const slides =
    project?.images && project.images.length > 0
      ? project.images
      : project?.image
        ? [project.image]
        : [];
  const totalSlides = slides.length;
  const currentIndex = totalSlides > 0 ? activeSlide % totalSlides : 0;

  useEffect(() => {
    setActiveSlide(0);
    setIsExpanded(false);
  }, [project?.id]);

  const handlePrevSlide = (e) => {
    if (e) e.stopPropagation();
    if (totalSlides <= 1) return;
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = (e) => {
    if (e) e.stopPropagation();
    if (totalSlides <= 1) return;
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  useEffect(() => {
    if (!project) return undefined;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isExpanded) {
          setIsExpanded(false);
        } else if (onClose) {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && totalSlides > 1) {
        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      } else if (e.key === 'ArrowRight' && totalSlides > 1) {
        setActiveSlide((prev) => (prev + 1) % totalSlides);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, totalSlides, isExpanded]);

  if (!project) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || totalSlides <= 1) return;
    const diff = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      } else {
        setActiveSlide((prev) => (prev + 1) % totalSlides);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{
        backgroundColor: 'rgba(20, 24, 31, 0.78)',
        backdropFilter: 'blur(8px)',
        zIndex: 2050,
        animation: 'fadeIn 0.2s ease-in-out',
        overflow: 'hidden',
        overscrollBehavior: 'contain',
      }}
      onClick={onClose}
    >
      <div
        className="bg-white position-relative w-100 my-auto"
        style={{
          maxWidth: '860px',
          borderRadius: '10px',
          maxHeight: '92dvh',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.28)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="btn position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center border-0"
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            backgroundColor: 'rgba(20, 24, 31, 0.8)',
            color: '#FFFFFF',
            zIndex: 10,
          }}
        >
          <X size={18} />
        </button>

        {/* Top Feature Image Slider */}
        <div
          className="position-relative overflow-hidden"
          style={{
            height: 'clamp(220px, 34vw, 330px)',
            backgroundColor: '#14181F',
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Expand Image Button */}
          {totalSlides > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(true);
              }}
              aria-label="Expand image to full screen"
              title="View full image"
              className="btn position-absolute top-0 start-0 m-3 d-flex align-items-center justify-content-center project-slider-nav"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(20, 24, 31, 0.78)',
                backdropFilter: 'blur(6px)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                zIndex: 10,
              }}
            >
              <Maximize2 size={16} strokeWidth={2.2} />
            </button>
          )}
          <div
            className="d-flex h-100"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
              transition: 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {slides.map((imgSrc, idx) => (
              <div
                key={`${project.id}-slide-${idx}`}
                className="flex-shrink-0 w-100 h-100"
                style={{ minWidth: '100%' }}
              >
                <img
                  src={imgSrc}
                  alt={`${project.alt} - view ${idx + 1}`}
                  className="w-100 h-100 object-fit-cover d-block"
                />
              </div>
            ))}
          </div>

          {/* Left & Right Slider Controls */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous project image"
                className="btn position-absolute top-50 start-0 translate-middle-y ms-2 ms-sm-3 d-flex align-items-center justify-content-center project-slider-nav"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(20, 24, 31, 0.72)',
                  backdropFilter: 'blur(6px)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  zIndex: 6,
                }}
              >
                <ChevronLeft size={20} strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next project image"
                className="btn position-absolute top-50 end-0 translate-middle-y me-2 me-sm-3 d-flex align-items-center justify-content-center project-slider-nav"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(20, 24, 31, 0.72)',
                  backdropFilter: 'blur(6px)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  zIndex: 6,
                }}
              >
                <ChevronRight size={20} strokeWidth={2.2} />
              </button>
            </>
          )}

          {/* Category Status Badge */}
          <span
            className="position-absolute bottom-0 start-0 m-3 px-3 py-1 rounded-1 text-uppercase fw-bold"
            style={{
              backgroundColor: 'var(--color-primary-orange)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-body)',
              fontSize: '10.5px',
              letterSpacing: '0.09em',
              zIndex: 6,
            }}
          >
            {project.category} • {project.status}
          </span>

          {/* Slide Dots + Counter */}
          {totalSlides > 1 && (
            <div
              className="position-absolute bottom-0 end-0 m-3 d-flex align-items-center gap-2 px-2 py-1 rounded-pill"
              style={{
                backgroundColor: 'rgba(20, 24, 31, 0.72)',
                backdropFilter: 'blur(6px)',
                zIndex: 6,
              }}
            >
              <div className="d-flex align-items-center gap-1 ps-1">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View image ${idx + 1} of ${totalSlides}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlide(idx);
                    }}
                    className="p-0 border-0"
                    style={{
                      width: idx === currentIndex ? '16px' : '6px',
                      height: '6px',
                      borderRadius: '999px',
                      backgroundColor:
                        idx === currentIndex ? 'var(--color-primary-orange)' : 'rgba(255, 255, 255, 0.5)',
                      transition: 'all 0.24s ease',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
              <span
                className="fw-semibold pe-1"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px',
                  color: '#FFFFFF',
                  letterSpacing: '0.04em',
                }}
              >
                {currentIndex + 1}/{totalSlides}
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-4 p-md-5 mobile-center-content text-center text-lg-start">
          <h3
            className="fw-bold text-uppercase mb-2"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1.25rem, 2.2vw, 1.7rem)',
              lineHeight: 1.25,
              color: '#111827',
            }}
          >
            {project.title}
          </h3>

          <p
            className="mb-4 mx-auto mx-lg-0"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14.5px',
              lineHeight: 1.7,
              color: '#4B5563',
            }}
          >
            {project.summary}
          </p>

          {/* 4 Metric Chips */}
          <div className="row g-2 g-sm-3 mb-4">
            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <MapPin size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Location
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.location}
                </span>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <Maximize2 size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Scale
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.area}
                </span>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <Mountain size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Topology
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.topology}
                </span>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <Clock size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Delivered
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.duration}
                </span>
              </div>
            </div>
          </div>

          {/* Site Challenge & Engineering Solution */}
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-6">
              <div
                className="p-3 rounded-2 h-100"
                style={{ border: '1px solid rgba(20, 24, 31, 0.08)' }}
              >
                <span
                  className="d-block text-uppercase fw-bold mb-1"
                  style={{ fontSize: '11px', letterSpacing: '0.07em', color: '#111827' }}
                >
                  TERRAIN CHALLENGE
                </span>
                <p className="mb-0" style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#4B5563' }}>
                  {project.challenge}
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div
                className="p-3 rounded-2 h-100"
                style={{ border: '1px solid rgba(252, 63, 4, 0.22)', backgroundColor: 'rgba(252, 63, 4, 0.03)' }}
              >
                <span
                  className="d-block text-uppercase fw-bold mb-1"
                  style={{ fontSize: '11px', letterSpacing: '0.07em', color: '#FC3F04' }}
                >
                  STRUCTURAL SOLUTION
                </span>
                <p className="mb-0" style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#374151' }}>
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          {/* Engineering Highlights */}
          <div className="mb-4">
            <span
              className="d-block text-uppercase fw-bold mb-2"
              style={{ fontSize: '11px', letterSpacing: '0.07em', color: '#111827' }}
            >
              KEY ARCHITECTURAL HIGHLIGHTS
            </span>
            <div className="row g-2">
              {project.highlights.map((item, idx) => (
                <div key={idx} className="col-12 col-sm-6">
                  <div className="d-flex align-items-center align-items-lg-start justify-content-center justify-content-lg-start gap-2">
                    <CheckCircle2 size={15} color="#FC3F04" className="flex-shrink-0" style={{ marginTop: '2px' }} />
                    <span style={{ fontSize: '13px', color: '#374151', lineHeight: 1.45 }}>{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookSimilar && onBookSimilar(project.serviceType);
              }}
              className="btn-brand-orange text-uppercase d-inline-flex align-items-center gap-2"
              style={{
                padding: '11px 24px',
                borderRadius: '4px',
                fontSize: '12px',
                letterSpacing: '0.07em',
              }}
            >
              <span>CONSULT FOR SIMILAR PROJECT</span>
              <ArrowRight size={14} strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="btn border-0 fw-bold text-uppercase"
              style={{
                backgroundColor: '#F3F1EC',
                color: '#14181F',
                padding: '11px 22px',
                borderRadius: '4px',
                fontSize: '12px',
                letterSpacing: '0.07em',
              }}
            >
              BACK TO PORTFOLIO
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {isExpanded && slides[currentIndex] && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-2 p-sm-4"
          style={{
            backgroundColor: 'rgba(10, 12, 16, 0.95)',
            backdropFilter: 'blur(10px)',
            zIndex: 2150,
            animation: 'fadeIn 0.18s ease-in-out',
          }}
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(false);
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Close Fullscreen Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(false);
            }}
            aria-label="Exit full screen image"
            className="btn position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: '#FFFFFF',
              zIndex: 20,
            }}
          >
            <X size={20} />
          </button>

          {/* Top Left Counter Pill */}
          {totalSlides > 1 && (
            <span
              className="position-absolute top-0 start-0 m-3 px-3 py-1 rounded-pill fw-semibold"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#FFFFFF',
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                letterSpacing: '0.05em',
                zIndex: 20,
              }}
            >
              {currentIndex + 1} / {totalSlides}
            </span>
          )}

          {/* Previous / Next Controls */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous full screen image"
                className="btn position-absolute top-50 start-0 translate-middle-y ms-2 ms-sm-4 d-flex align-items-center justify-content-center project-slider-nav"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(20, 24, 31, 0.78)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  zIndex: 20,
                }}
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next full screen image"
                className="btn position-absolute top-50 end-0 translate-middle-y me-2 me-sm-4 d-flex align-items-center justify-content-center project-slider-nav"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(20, 24, 31, 0.78)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  zIndex: 20,
                }}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          {/* Full Uncropped Image */}
          <img
            src={slides[currentIndex]}
            alt={`${project.alt} - full view ${currentIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '94vw',
              maxHeight: '88dvh',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: '6px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)',
            }}
          />
        </div>
      )}
    </div>
  );
}
