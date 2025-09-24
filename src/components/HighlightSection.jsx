import React, { useEffect, useState } from "react";
import Slide from "./Slide.jsx";
import { generatorCardData as slides } from "./data.js";

function HighlightSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="homeSlider" style={{ position: "relative" }}>
      {/* Prev Button */}
      <button
        className="carousel-control-prev"
        onClick={goToPrev}
        style={{
          position: "absolute",
          top: "50%",
          left: "20px",
          zIndex: 1,
          color: "#fff",
          border: "none",
          fontSize: "2rem",
          cursor: "pointer",
        }}
      >
        ‹
      </button>

      <div className="carousel-container position-relative overflow-hidden">
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <Slide key={index} slide={slide} isActive={index === activeIndex} />
          ))}
        </div>
      </div>

      {/* Next Button */}
      <button
        className="carousel-control-next"
        onClick={goToNext}
        style={{
          position: "absolute",
          top: "50%",
          right: "20px",
          zIndex: 1,
          color: "#fff",
          border: "none",
          fontSize: "2rem",
          cursor: "pointer",
        }}
      >
        ›
      </button>
    </section>
  );
}

export default HighlightSection;
