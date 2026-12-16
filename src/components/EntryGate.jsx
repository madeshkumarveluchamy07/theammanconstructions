import React, { useState, useEffect, useRef } from 'react';
import mountainSunriseImg from '../assets/The Amman Constructions Mountain Sunrise (1).webp';
import starLogoImg from '../assets/star_logo_transparent.png';

/**
 * Full-screen welcome entry screen featuring "The Amman Constructions Mountain Sunrise (1)".
 * Desktop: company star emblem with "CLICK HERE" below it smoothly following the cursor.
 * Touch / Keyboard: company star emblem with "CLICK HERE" centered near the bottom.
 */
export default function EntryGate({ onEnter }) {
  const [isLeaving, setIsLeaving] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const cursorRef = useRef(null);
  const targetPos = useRef({ x: -200, y: -200 });
  const currentPos = useRef({ x: -200, y: -200 });
  const hasMoved = useRef(false);
  const rafId = useRef(null);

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

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleEnter();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Click here to enter The Amman Constructions website"
      onClick={handleEnter}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      className={`entry-gate-screen${isLeaving ? ' is-leaving' : ''}${cursorVisible ? ' is-hovering' : ''}`}
    >
      {/* Ambient full-viewport blurred backdrop for seamless portrait mobile framing */}
      <img
        src={mountainSunriseImg}
        alt=""
        aria-hidden="true"
        className="entry-gate-bg-blur"
      />

      {/* Crisp full-screen Mountain Sunrise artwork */}
      <img
        src={mountainSunriseImg}
        alt="The Amman Constructions Mountain Sunrise"
        className="entry-gate-image"
      />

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
          />
          <span className="entry-logo-text">CLICK HERE</span>
        </div>
      </div>

      {/* Touch / Keyboard Fallback: Company Star Logo anchored bottom-center */}
      <div className="entry-touch-cta" aria-hidden="true">
        <div className="entry-logo-badge entry-logo-badge--touch">
          <img
            src={starLogoImg}
            alt=""
            className="entry-logo-img"
          />
          <span className="entry-logo-text">CLICK HERE</span>
        </div>
      </div>
    </div>
  );
}
