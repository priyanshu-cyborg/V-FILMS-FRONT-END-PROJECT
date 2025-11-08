import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Assets
import FilmProduction from "../assets/FilmProduction.png";
import Branding from "../assets/Branding.png";
import ArtCuration from "../assets/Art Curation.png";

export default function Services() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const services = [
    {
      img: FilmProduction,
      title: "Film Production",
      desc: "We create cinematic stories that connect emotions and inspire people.",
      link: "/services/film-production",
    },
    {
      img: Branding,
      title: "Branding",
      desc: "We build strong brand identities that stand out and speak clearly.",
      link: "/services/branding",
    },
    {
      img: ArtCuration,
      title: "Art Curation",
      desc: "We curate visual experiences that merge creativity and culture.",
      link: "/services/art-curation",
    },
  ];

  return (
    <section id="services" className="py-20 bg-[#fdf7f2]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-3xl md:text-4xl font-semibold text-[#2b2b2b] mb-4"
        >
          Our Services
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm md:text-base"
        >
          We bring ideas to life through film, design, and art. Our goal is to
          craft visuals that tell stories and leave lasting impressions.
        </motion.p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src={s.img}
                alt={s.title}
                className="object-fit border-1 border-white rounded-xl w-28 h-28 object-contain mx-auto mb-5 hover:scale-125 transition-all duration-300"
              />
              <h3 className="text-lg font-semibold text-[#2b2b2b] mb-2">
                {s.title}
              </h3>
              <p className="text-gray-600 text-sm mb-5">{s.desc}</p>
              <Link
                to={s.link}
                className="inline-block px-5 py-2 bg-[#e76a2d] text-white text-sm rounded-md hover:bg-[#cf5b22] transition"
              >
                Learn More
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 text-gray-700 italic text-sm"
        >
          “Great stories deserve great visuals — we make that happen.”
        </motion.p>
      </div>
    </section>
  );
}
