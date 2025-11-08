import React from "react";
import { motion } from "framer-motion";
import IndiaGate from "../assets/Vector.png";
import GroupImage from "../assets/Group2.png";

export default function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-[#f9f4ef] to-[#f2e6dc]"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-3xl md:text-4xl font-semibold text-[#5a4336] mb-4"
        >
          About Our Studio
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm md:text-base"
        >
          We’re a team of creators and storytellers crafting cinematic experiences
          that connect people through emotion, color, and art.
        </motion.p>

        {/* Content Grid */}
        <div className="grid md:grid-cols-3 gap-10 items-center">
          {/* Left image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center"
          >
            <img
              src={IndiaGate}
              alt="India Gate"
              className="w-56 md:w-64 object-contain scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* Center text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center md:text-left"
          >
            <h3 className="text-xl font-semibold text-[#7e6b63] mb-3">
              Who We Are
            </h3>
            <p className="text-gray-700 leading-relaxed text-sm md:text-base">
              At <span className="font-medium text-[#e76a2d]">Varnas Studios</span>,
              we blend creativity and precision — transforming ideas into striking
              visuals. From films and branding to digital storytelling, we bring
              imagination to life.
            </p>
            <div className="mt-6">
              <a
                href="#contact"
                className="inline-block bg-[#e76a2d] text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-[#cf5b22] transition"
              >
                Work With Us
              </a>
            </div>
          </motion.div>

          {/* Right image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center"
          >
            <img
              src={GroupImage}
              alt="Team group"
              className="w-64 md:w-72 object-contain hover:scale-105 transition-transform duration-500 rounded-lg shadow-md"
            />
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 text-[#5a4336] italic text-sm md:text-base"
        >
          “Every frame tells a story — we make sure it’s unforgettable.”
        </motion.p>
      </div>
    </section>
  );
}
