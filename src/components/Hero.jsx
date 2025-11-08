import React from "react";
import HeroMandala from "../assets/HeroMandala.png";
import HeroLogo from "../assets/HeroLogo.png";

export default function Hero() {
  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-[#8aff9aa9] to-[#f7eee9] px-6"
    >
      {/* Logo + Mandala */}
      <div className="relative flex flex-col items-center mb-8">
        <img
          src={HeroMandala}
          alt="Mandala"
          className="w-40 sm:w-56 md:w-72 opacity-90"
        />
        <img
          src={HeroLogo}
          alt="V Films Logo"
          className="absolute top-1/2 -translate-y-1/2 w-24 sm:w-32"
        />
      </div>

      {/* Text Content */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1a1a1a] mb-3">
        V Films
      </h1>
      <p className="text-gray-600 text-sm sm:text-base max-w-xl leading-relaxed mb-6">
        Where stories find their voice — crafting cinematic experiences that
        connect, inspire, and endure.
      </p>

      {/* Highlights */}
      <div className="flex items-center justify-center gap-3 text-sm text-gray-700 mb-6">
        <span className="text-[#e76a2d] font-semibold">Films</span>
        <span>•</span>
        <span>Brands</span>
        <span>•</span>
        <span>Art</span>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => scrollToSection("services")}
          className="px-6 py-3 bg-[#e76a2d] text-white rounded-md text-sm sm:text-base hover:bg-[#cf5b22] transition"
        >
          Explore More
        </button>
        <button
          onClick={() => scrollToSection("studio")}
          className="px-6 py-3 border border-[#e76a2d] text-[#e76a2d] rounded-md text-sm sm:text-base hover:bg-[#ffece1] transition"
        >
          View Studio
        </button>
      </div>

      {/* Divider line */}
      <div className="w-24 h-0.5 bg-[#e76a2d] mt-8 rounded" />
    </section>
  );
}
