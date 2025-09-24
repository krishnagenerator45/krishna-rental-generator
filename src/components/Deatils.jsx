import React from 'react';

function Details() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-primary border-t-4 border-black-50 w-full">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-blue-900">
        ⚡ Krishna Generator – Powering Every Moment! ⚡
      </h1>

      {/* Tagline */}
      <p className="text-lg md:text-xl italic text-center text-gray-700 mb-8">
        “Power Anytime, Anywhere.”
      </p>

      {/* Paragraphs */}
      <div className="space-y-5 text-base md:text-lg leading-relaxed text-gray-800">
        <p>
          Looking for a reliable power partner? <strong>Krishna Generator</strong> has you covered! 
          We specialize in rental of high-performance diesel generators designed to keep your world running – whether at work, at home, or at celebrations.
        </p>

        <p>
          From construction sites and industrial operations to standby power for hotels, restaurants, and offices, 
          we deliver dependable energy when you need it most. <em>“Reliable Power, Reliable You.”</em>
        </p>

        <p>
          Planning a big celebration? Our generators are perfect for DJ setups, Navratri nights, weddings, parties, and all Indian festivals – 
          making sure the lights, music, and memories never stop. <em>“Lighting Up Your Moments.” 🎉</em>
        </p>

        <p>
          With fuel-efficient machines, 24/7 support, quick delivery, and flexible rental plans, <strong>Krishna Generator</strong> is your go-to 
          solution for hassle-free power. Wherever there’s a need for electricity, we’re right there with you! <em>“Energy That Never Stops.” 🔋</em>
        </p>

        <p className="text-center font-semibold text-blue-800 text-lg mt-8">
          ✨ Krishna Generator – Because Every Event Deserves Uninterrupted Power. ✨
        </p>
      </div>
    </div>
  );
}

export default Details;
