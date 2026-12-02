"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

const serviceCategories = [
  { id: "all", label: "All Services" },
  { id: "mep", label: "MEP & Electrical" },
  { id: "civil", label: "Civil & Fit-outs" },
  { id: "fire", label: "Firefighting" },
  { id: "cleaning", label: "Cleaning & Manpower" }
];

const services = [
  {
    category: "mep",
    title: "Electro-Mechanical & Substation Works",
    tag: "Commercial & Industrial",
    image: "/media/Gemini_Generated_Image_sqgdbqsqgdbqsqgd.png",
    description: "Design, installation, and commissioning of electrical equipment substations, high-voltage panel boards, stadium electrification, and wiring.",
    highlights: ["Panel boards installation", "Electrification pathways", "Cable fault checking", "Utility line maintenance"]
  },
  {
    category: "mep",
    title: "Commercial & Industrial Plumbing",
    tag: "Registered Plumbers",
    image: "/media/Gemini_Generated_Image_l3ebsjl3ebsjl3eb.png",
    description: "Domestic, commercial, and industrial plumbing solutions including geyser setups, leak detection, drainage networks, and water-saving systems.",
    highlights: ["Geyser & fixture installation", "Pipe leakage troubleshooting", "Industrial water manifolds", "Drainage repairs"]
  },
  {
    category: "fire",
    title: "Fire Alarm & Firefighting Systems",
    tag: "Life Safety & Defense",
    image: "/media/Gemini_Generated_Image_w7l72cw7l72cw7l7.png",
    description: "Complete building safety: fire sprinkler systems, fire hydrants, optical smoke detection, extinguisher installations, and statutory AMC maintenance.",
    highlights: ["Sprinkler system loops", "Fire hydrant installations", "Smoke detection alarms", "Annual maintenance contracts (AMC)"]
  },
  {
    category: "civil",
    title: "Architectural Gypsum & False Ceilings",
    tag: "Interior Fit-outs",
    image: "/media/Gemini_Generated_Image_3d4a4s3d4a4s3d4a.png",
    description: "Precision fitting and fastening of wallboards, sheetrock into specified positions, acoustic panels, and decorative 3D multi-level ceilings.",
    highlights: ["Framing, drywall & trim", "Curved & stepped ceiling designs", "Acoustic drywall boards", "Tape jointing & smooth finish"]
  },
  {
    category: "civil",
    title: "Painting, Floor Screeding & Waterproofing",
    tag: "Protective Coatings",
    image: "/media/Gemini_Generated_Image_dnvqz2dnvqz2dnvq.png",
    description: "Floor painting, anti-slip floor coatings, line markings, concrete floor repairs, waterproofing membrane for walls and roofs, and plastering.",
    highlights: ["Industrial epoxy floor coatings", "Membrane roof waterproofing", "Interior & exterior emulsion", "Road and floor line markings"]
  },
  {
    category: "civil",
    title: "Glass Glazing & ACP Cladding Facades",
    tag: "Exterior Contracting",
    image: "/media/Gemini_Generated_Image_izp3vsizp3vsizp3.png",
    description: "Modern commercial building envelopes using high-grade Aluminium Composite Panels (ACP), curtain wall glass glazing, and structural steel fabrication.",
    highlights: ["ACP composite facade cladding", "Reflective curtain wall glazing", "Aluminium windows & doors", "Custom steel framework"]
  },
  {
    category: "cleaning",
    title: "House & Commercial Office Cleaning",
    tag: "Hygiene & Sanitization",
    image: "/media/Gemini_Generated_Image_rftpr3rftpr3rftp.png",
    description: "Deep office and residential cleaning that radiates an aura of positivity, rejuvenation, and pristine cleanliness for corporate and private clients.",
    highlights: ["Corporate office cleaning", "Post-construction debris cleanup", "Residential deep sanitization", "Eco-friendly cleaning agents"]
  },
  {
    category: "cleaning",
    title: "Skilled & Unskilled Manpower Supply",
    tag: "Certified Workforce",
    image: "/media/Gemini_Generated_Image_1r8fmb1r8fmb1r8f.png",
    description: "Immediate deployment of safety-trained trade professionals: certified electricians, plumbers, masons, carpenters, welders, painters, and helpers.",
    highlights: ["Certified trade technicians", "Trained in safety protocols", "Short & long-term contracts", "Full compliance with Qatar law"]
  },
  {
    category: "mep",
    title: "Telecommunication & Satellite Infrastructure",
    tag: "VSAT & Radio Coverage",
    image: "/media/Gemini_Generated_Image_7qhkyl7qhkyl7qhk.png",
    description: "Uninterrupted telephone and satellite communications across remote sites and corporate offices by MSS and quasi-global VSAT coverage.",
    highlights: ["Two-thirds globe MSS coverage", "Quasi-global VSAT coverage", "Emergency satellite phones", "On-site antenna setups"]
  }
];

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = activeTab === "all" ? services : services.filter(s => s.category === activeTab);

  return (
    <section id="services" className="py-12 sm:py-16 bg-[#ffffff] border-t border-[#390066]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Clevaro Section Header: Exact Subheading & H2 */}
        <RevealOnScroll direction="up">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3e8ff] text-[#390066] text-xs font-semibold mb-3">
              <span>Services & Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#390066] tracking-tight">
              Cleaning That Fits Your Life.
            </h2>
            <p className="mt-4 text-[#645b70] text-base sm:text-lg leading-relaxed">
              From weekly MEP maintenance to large-scale structural fit-outs and professional cleaning, 
              every service is delivered by trained, insured Qatar professionals.
            </p>
          </div>
        </RevealOnScroll>

        {/* Clevaro Filter Pills */}
        <RevealOnScroll direction="up" delay={0.1}>
          <div className="flex flex-wrap items-center gap-2 mb-12">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
                  activeTab === cat.id
                    ? "bg-[#390066] text-[#ff6b00] shadow-xs scale-105"
                    : "bg-[#faf8fc] text-[#645b70] hover:bg-[#f3e8ff] hover:text-[#390066]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Clevaro Cards Grid: Clean off-white surface, rounded-3xl, with Media Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence>
            {filtered.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -8, rotate: idx % 2 === 0 ? 1 : -1, transition: { duration: 0.25 } }}
                className="rounded-3xl bg-[#faf8fc] overflow-hidden border border-[#390066]/8 hover:border-[#390066] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative w-full h-48 overflow-hidden bg-[#390066]/5">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[#ffffff]/90 backdrop-blur-xs border border-[#390066]/8 text-xs font-bold text-[#390066] shadow-xs">
                        {service.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-8">
                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-[#390066] mb-3 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#645b70] leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Bullets */}
                    <ul className="space-y-2 mb-2">
                      {service.highlights.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs font-medium text-[#1d122b]">
                          <Check className="w-4 h-4 text-[#390066] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="p-8 pt-0">
                  <div className="pt-4 border-t border-[#390066]/8 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#645b70]">State of Qatar</span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#390066] hover:text-[#645b70] transition-colors"
                    >
                      <span>Request Details</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#390066]" />
                    </Link>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
