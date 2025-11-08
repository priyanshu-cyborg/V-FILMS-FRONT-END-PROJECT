import React from "react";
import { motion } from "framer-motion";
import IndiaGate from "../assets/Vector.png";

export default function Gallery() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const photos = [
    {
      id: 1,
      img: IndiaGate,
      caption: "On Set • Varnas Studios",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
      caption: "Moments in Motion",
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1534214261430-3f7a43d54b3d",
      caption: "Lights • Camera • Story",
    },
    {
      id: 4,
      img: "https://images.unsplash.com/photo-1518972559570-0a555c0d3c3d",
      caption: "Frames of Creativity",
    },
  ];

  return (
    <section
      id="gallery"
      className="py-24 bg-gradient-to-b from-[#fff8f4] to-[#fce3d2]"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto px-6"
      >
        <motion.h2
          variants={item}
          className="text-center text-4xl md:text-5xl font-serif font-semibold text-[#2b2b2b] mb-6"
        >
          Crafting Stories Through the Lens
        </motion.h2>

        <motion.p
          variants={item}
          className="text-center text-gray-600 max-w-2xl mx-auto mb-16 text-sm sm:text-base"
        >
          A visual journey showcasing moments where creativity, motion, and light
          converge into timeless frames.
        </motion.p>

        <motion.div
          variants={item}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-center"
        >
          {photos.map((p) => (
            <motion.div
              key={p.id}
              className="relative group overflow-hidden rounded-2xl shadow-xl w-full h-80"
              whileHover={{
                scale: 1.03,
                y: -6,
                transition: { type: "spring", stiffness: 200, damping: 15 },
              }}
            >
              <motion.img
                src={p.img}
                alt={p.caption}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Caption */}
              <motion.div
                className="absolute bottom-5 left-5 text-white"
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-lg font-semibold drop-shadow-md">{p.caption}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={item}
          className="text-gray-600 mt-16 text-center max-w-3xl mx-auto text-sm sm:text-base"
        >
          Every picture tells a story — behind the scenes, between takes, and
          beyond the spotlight. Our passion is turning fleeting moments into
          everlasting art.
        </motion.p>
      </motion.div>
    </section>
  );
}
