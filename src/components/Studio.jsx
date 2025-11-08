import React, { useState } from "react";
import ThumbLogo from "../assets/ThumbLogo.png";

export default function Studio() {
  const [showVideo, setShowVideo] = useState(false);

  const features = [
    {
      id: 1,
      title: "Green Screen Studio",
      desc: "Full production-ready setup with lighting and color calibration.",
      icon: "🎬",
    },
    {
      id: 2,
      title: "Editing Suite",
      desc: "Advanced color grading, sound design, and visual effects.",
      icon: "🎛️",
    },
    {
      id: 3,
      title: "Remote Collaboration",
      desc: "Work with directors and editors anywhere in the world.",
      icon: "🔗",
    },
  ];

  return (
    <section
      id="studio"
      className="py-20 bg-gradient-to-b from-[#fffaf6] to-[#f7eee9] text-[#1a1a1a]"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <p className="text-sm text-[#e76a2d] uppercase tracking-widest mb-2">
          Studio
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
          A Virtual Studio with{" "}
          <span className="text-[#e76a2d]">Limitless Creativity</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
          From concept to final cut — we provide production, post, and
          collaboration tools to help filmmakers bring stories to life.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <button
            onClick={() => setShowVideo(true)}
            className="px-6 py-3 bg-[#e76a2d] text-white rounded-md hover:bg-[#cf5b22] transition"
          >
            🎥 Watch Demo Reel
          </button>
          <a
            href="#contact"
            className="px-6 py-3 border border-[#e76a2d] text-[#e76a2d] rounded-md hover:bg-[#ffece1] transition"
          >
            Contact Studio
          </a>
        </div>

        {/* Video Preview */}
        <div className="max-w-xl mx-auto mb-10 relative rounded-xl overflow-hidden shadow-lg border border-[#e7d2c4]/70">
          <img
            src={ThumbLogo}
            alt="Studio Thumbnail"
            className="w-full h-auto object-cover"
          />
          <button
            onClick={() => setShowVideo(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-3xl hover:bg-black/60 transition"
          >
            ▶
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          {features.map((f) => (
            <div
              key={f.id}
              className="border border-[#e7d2c4]/60 bg-white/70 rounded-lg p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="text-3xl mb-2">{f.icon}</div>
              <h4 className="font-semibold mb-1">{f.title}</h4>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Simple video modal */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-3xl bg-black rounded-lg overflow-hidden">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-3 right-3 text-white text-2xl font-bold"
            >
              ×
            </button>
            <iframe
              src="https://www.youtube.com/embed/j2FL2TitevA?autoplay=1"
              title="Studio Demo Reel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full aspect-video"
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}
