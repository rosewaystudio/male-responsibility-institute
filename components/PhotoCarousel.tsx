"use client";

import Image from "next/image";
import { useRef } from "react";
import { classroomPhotos } from "@/lib/content";

// Swipeable row of photos. No autoplay: people move it with the arrows, a swipe, or the scroll bar.
export default function PhotoCarousel() {
  const track = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.querySelector("li");
    const step = slide ? slide.getBoundingClientRect().width + 16 : el.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Photos from the classroom">
      <ul className="carousel-track" ref={track} tabIndex={0}>
        {classroomPhotos.map((photo, i) => (
          <li key={i} className="carousel-slide" aria-label={`Photo ${i + 1} of ${classroomPhotos.length}`}>
            {photo.src ? (
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 720px) 75vw, 300px" />
            ) : (
              <span className="carousel-empty">Photo coming soon</span>
            )}
          </li>
        ))}
      </ul>
      <div className="carousel-controls">
        <button type="button" className="carousel-btn" onClick={() => move(-1)} aria-label="Previous photos">
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" className="carousel-btn" onClick={() => move(1)} aria-label="Next photos">
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
