"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { motion } from "framer-motion";

function FounderHeroSection() {
  return (
    <div className="flex flex-col overflow-hidden bg-gradient-to-b from-black via-black/95 to-transparent">
      <ContainerScroll
        titleComponent={
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-sm md:text-base text-purple-400 font-medium tracking-wider uppercase">
              Meet the Visionary
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Dhiren Amrith
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light">
              Founder & Managing Director
            </p>
            <p className="text-lg md:text-xl text-purple-300 font-medium">
              Dsquare Constructions, Madurai
            </p>
          </motion.div>
        }
      >
        <div className="relative w-full h-full">
          <img
            src="https://i.ibb.co/BxBGKsK/Whats-App-Image-2025-10-26-at-10-30-05-8d09defb.jpg"
            alt="Dhiren Amrith - Founder of Dsquare Constructions"
            className="mx-auto rounded-2xl object-cover h-full w-full object-center"
            draggable={false}
          />
          {/* Overlay gradient for better text readability if needed */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-2xl" />
        </div>
      </ContainerScroll>

      {/* Founder Bio Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Main Story */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Building Dreams, Shaping Skylines
            </h2>
            <div className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed">
              <p>
                Dhiren Amrith is the visionary founder and managing director of{" "}
                <span className="text-purple-400 font-semibold">Dsquare Constructions</span>,
                one of Madurai's fast-growing names in modern infrastructure and residential design.
              </p>
              <p>
                With a strong foundation in civil engineering and an eye for innovation, Dhiren has
                transformed Dsquare from a local construction firm into a symbol of trust, quality,
                and contemporary architectural excellence.
              </p>
              <p>
                Driven by his belief that every structure should tell a story of integrity and
                craftsmanship, Dhiren has led projects that seamlessly blend functionality with
                aesthetics — from high-end residences and commercial spaces to sustainable
                infrastructure developments.
              </p>
            </div>
          </div>

          {/* Right Column - Values & Vision */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Leadership & Vision
              </h3>
              <div className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed">
                <p>
                  Under his leadership, Dsquare Constructions has earned a reputation for timely
                  execution, ethical project management, and a client-first approach.
                </p>
                <p>
                  Beyond his technical expertise, Dhiren is deeply committed to redefining the
                  construction experience in South India through transparency, creativity, and
                  innovation.
                </p>
              </div>
            </div>

            {/* Key Pillars */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                { label: "Trust", icon: "🤝" },
                { label: "Quality", icon: "⭐" },
                { label: "Innovation", icon: "💡" },
                { label: "Excellence", icon: "🏆" }
              ].map((pillar, index) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/20 rounded-xl p-4 text-center"
                >
                  <div className="text-3xl mb-2">{pillar.icon}</div>
                  <div className="text-white font-semibold">{pillar.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 text-center"
        >
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-200 italic leading-relaxed max-w-4xl mx-auto">
            "Through Dsquare Constructions, I'm not just building spaces — I'm shaping the future
            skyline of Madurai with{" "}
            <span className="text-purple-400 font-semibold">purpose</span>,{" "}
            <span className="text-pink-400 font-semibold">precision</span>, and{" "}
            <span className="text-blue-400 font-semibold">integrity</span>."
          </blockquote>
          <p className="mt-6 text-gray-400 text-lg">— Dhiren Amrith</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
export default FounderHeroSection