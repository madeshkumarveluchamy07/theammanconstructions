import React, { useState, useEffect, useRef } from 'react';
import mountainSunriseImg from '../assets/mountain2.jpg';
import mountainMobileImg from '../assets/mountain2-mobile.jpg';
import starLogoImg from '../assets/star_logo_optimized.png';

/**
 * Full-screen welcome entry screen featuring full-bleed desktop & mobile portrait artwork.
 * Desktop: company star emblem with "CLICK HERE" below it smoothly following the cursor.
 * Mobile / Touch: draggable company star emblem ("CLICK HERE") — drag to move, tap/click to enter.
 */
export default function EntryGate({ onEnter }) {
  const [isLeaving, setIsLeaving] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDraggingBadge, setIsDraggingBadge] = useState(false);

  const cursorRef = useRef(null);
  const targetPos = useRef({ x: -200, y: -200 });
  const currentPos = useRef({ x: -200, y: -200 });
  const hasMoved = useRef(false);
  const rafId = useRef(null);

  const liveOffsetRef = useRef({ x: 0, y: 0 });
  const suppressContainerClick = useRef(false);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
    moved: false,
  });

  useEffect(() => {
    const animate = () => {
      const lerp = 0.18;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * lerp;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerp;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    const { clientX, clientY } = e;

    if (!hasMoved.current) {
      currentPos.current = { x: clientX, y: clientY };
      hasMoved.current = true;
    }
    targetPos.current = { x: clientX, y: clientY };

    if (!cursorVisible) {
      setCursorVisible(true);
    }
  };

  const handlePointerLeave = () => {
    setCursorVisible(false);
    hasMoved.current = false;
  };

  const handleEnter = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    setTimeout(() => {
      onEnter && onEnter();
    }, 450);
  };

  const handleScreenClick = () => {
    if (suppressContainerClick.current) {
      suppressContainerClick.current = false;
      return;
    }
    handleEnter();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleEnter();
    }
  };

  const handleBadgePointerDown = (e) => {
    e.stopPropagation();
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      baseX: liveOffsetRef.current.x,
      baseY: liveOffsetRef.current.y,
      moved: false,
    };
    setIsDraggingBadge(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Fallback safely if pointer capture is unsupported
    }
  };

  const handleBadgePointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag.active || (drag.pointerId !== null && e.pointerId !== drag.pointerId)) {
      return;
    }
    e.stopPropagation();

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.moved && Math.hypot(dx, dy) > 8) {
      drag.moved = true;
    }

    if (drag.moved) {
      const halfW = typeof window !== 'undefined' ? window.innerWidth / 2 : 200;
      const viewH = typeof window !== 'undefined' ? window.innerHeight : 700;
      const maxHorizontal = Math.max(40, halfW - 64);
      const minVertical = Math.min(-40, -(viewH - 180));
      const maxVertical = 24;

      const nextX = Math.max(-maxHorizontal, Math.min(maxHorizontal, drag.baseX + dx));
      const nextY = Math.max(minVertical, Math.min(maxVertical, drag.baseY + dy));

      liveOffsetRef.current = { x: nextX, y: nextY };
      setDragOffset({ x: nextX, y: nextY });
    }
  };

  const finishBadgeDrag = (e, shouldCheckTap) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }

    const wasDragged = drag.moved;
    drag.active = false;
    drag.pointerId = null;
    drag.moved = false;
    setIsDraggingBadge(false);

    suppressContainerClick.current = true;
    setTimeout(() => {
      suppressContainerClick.current = false;
    }, 120);

    if (shouldCheckTap && !wasDragged) {
      handleEnter();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      data-nosnippet
      aria-label="Click here to enter The Amman Constructions website"
      onClick={handleScreenClick}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      className={`entry-gate-screen${isLeaving ? ' is-leaving' : ''}${cursorVisible ? ' is-hovering' : ''}`}
    >
      {/* Full-screen artwork covering desktop landscape and mobile portrait edge-to-edge */}
      <picture className="entry-gate-picture">
        <source
          media="(max-width: 767.98px) and (orientation: portrait)"
          srcSet={mountainMobileImg}
        />
        <img
          src={mountainSunriseImg}
          alt="The Amman Constructions Mountain Sunrise"
          className="entry-gate-image"
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />
      </picture>

      {/* Desktop: Company Star Logo ("CLICK HERE" below) following cursor */}
      <div
        ref={cursorRef}
        className={`entry-cursor-follower${cursorVisible ? ' is-active' : ''}${isPressed ? ' is-pressed' : ''}`}
        aria-hidden="true"
      >
        <div className="entry-logo-badge">
          <img
            src={starLogoImg}
            alt=""
            className="entry-logo-img"
            draggable={false}
          />
          <span className="entry-logo-text">CLICK HERE</span>
        </div>
      </div>

      {/* Mobile / Touch: Draggable Company Star Logo — drag to move, click/tap to enter */}
      <div
        className={`entry-touch-cta${isDraggingBadge ? ' is-dragging' : ''}`}
        style={{
          transform: `translate3d(calc(-50% + ${dragOffset.x}px), ${dragOffset.y}px, 0)`,
        }}
        onPointerDown={handleBadgePointerDown}
        onPointerMove={handleBadgePointerMove}
        onPointerUp={(e) => finishBadgeDrag(e, true)}
        onPointerCancel={(e) => finishBadgeDrag(e, false)}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="entry-logo-badge entry-logo-badge--touch">
          <img
            src={starLogoImg}
            alt=""
            className="entry-logo-img"
            draggable={false}
          />
          <span className="entry-logo-text">CLICK HERE</span>
        </div>
      </div>
    </div>
  );
}
