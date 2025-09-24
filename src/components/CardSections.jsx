import React from "react";
import { generatorCardData } from "./data.js";


function CardSections() {
  return (
    <div className="container py-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-black text-3xl">
          Krishna Rental Generator
        </h2>
        <p className="text-muted text-black">
          Explore our top Generator
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {generatorCardData.map((card) => (
          <div key={card.title} className="m-2">
            <div
              className="card h-auto shadow-lg border-0 p-4"
              style={{
                backgroundColor: "rgba(250, 250, 250 , 0.4)",
                borderRadius: "1.5rem",
                backdropFilter: "blur(6px)",
                color: "white",
              }}
            >
              {/* Image */}
              <div
                style={{
                  height: "250px",
                  overflow: "hidden",
                  borderTopLeftRadius: "0.75rem",
                  borderTopRightRadius: "0.75rem",
                  backgroundColor: card.image ? "transparent" : "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {card.image ? (
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-muted">No Image Available</span>
                )}
              </div>

              {/* Card Body */}
              <div className="card-body d-flex flex-column text-black mt-3">
                <h5 className="card-title fw-bold mb-2 text-lg text-center">{card.title}</h5>

                <p
                  className="mb-2"
                  style={{ fontSize: "0.95rem", lineHeight: "1.5" }}
                >
                  {card.desc}
                </p>

                {/* End Note */}
                <p
                  className="text-sm font-italic text-light mb-3"
                  style={{ fontStyle: "italic", fontSize: "0.85rem" }}
                >
                  {card.end}
                </p>

                {/* Button */}
                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm mt-auto w-full text-black text-center"
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#000",
                    borderRadius: "0.5rem",
                    fontWeight: "500",
                    padding: "0.5rem 1rem",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#79B9D2";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#443E32";
                    e.target.style.color = "#ffffff";
                  }}
                  aria-label={`More about ${card.title}`}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardSections;

