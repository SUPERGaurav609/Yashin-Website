"use client";

import RevealOnScroll from "./RevealOnScroll";
import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Target, Compass, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-[#390066] text-[#faf8fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Clevaro Dark Section Header with Executive Partnership Visual from media */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <RevealOnScroll direction="up">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3e8ff]/15 border border-[#f3e8ff]/20 text-[#ff6b00] text-xs font-semibold mb-4">
                  <span>More Than Clean. Made With Care.</span>
                </div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mb-6">
                  We Clean Spaces. <br />
                  You Enjoy Life.
                </h2>
                <p className="text-base sm:text-lg text-[#f3e8ff]/80 leading-relaxed font-normal mb-6">
                  Yashin Facilities Management and Services W.L.L. was established in 2014 in Doha, Qatar. 
                  Focused on providing full-time, world-class, and professional services across medium 
                  and large private and commercial facilities, hotels, and condominiums.
                </p>
                <div className="flex items-center gap-4 text-xs font-semibold text-[#f3e8ff]/70">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b00]" />
                    <span>Doha HQ Office</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b00]" />
                    <span>C.R. No. 191809</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b00]" />
                    <span>Est. 2014</span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-5">
            <RevealOnScroll direction="right" delay={0.15}>
              <div className="relative h-[320px] sm:h-[380px] rounded-3xl overflow-hidden border border-[#f3e8ff]/15 shadow-2xl group bg-[#260045]">
                <Image
                  src="/media/Gemini_Generated_Image_28mi0w28mi0w28mi.png"
                  alt="Corporate Business Collaboration and Executive Partnership"
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#260045]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#260045]/90 backdrop-blur-md border border-[#f3e8ff]/10">
                  <p className="text-[11px] text-[#ff6b00] font-bold uppercase tracking-wider">Trusted Management</p>
                  <p className="text-sm font-bold text-white">Full-Spectrum Facility Engineering in Qatar</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* 3 Clevaro Dark Cards with Values & Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16" id="values">
          
          <RevealOnScroll direction="up" delay={0.1}>
            <motion.div 
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-[#260045] border border-[#f3e8ff]/10 flex flex-col justify-between h-full group transition-all duration-300 overflow-hidden"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#390066]">
                <Image
                  src="/media/introduction.png"
                  alt="Smart Facility Technology Display"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff5b00] text-white flex items-center justify-center font-black shadow-md">
                    <Target className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold text-white mb-2">Our Objective</h3>
                <p className="text-xs text-[#f3e8ff]/70 leading-relaxed mb-4">
                  Striving to achieve excellence in facility and MEP services across Doha, Qatar through 
                  creativity, responsiveness, and uncompromising quality standards.
                </p>
                <div className="pt-3 border-t border-[#f3e8ff]/10 text-xs text-[#ff6b00] font-semibold">
                  Excellence in Execution
                </div>
              </div>
            </motion.div>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.2}>
            <motion.div 
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-[#260045] border border-[#f3e8ff]/10 flex flex-col justify-between h-full group transition-all duration-300 overflow-hidden"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#390066]">
                <Image
                  src="/media/Gemini_Generated_Image_x1prs6x1prs6x1pr.png"
                  alt="Sustainable Facility Engineering"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff5b00] text-white flex items-center justify-center font-black shadow-md">
                    <Compass className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold text-white mb-2">Corporate Values</h3>
                <p className="text-xs text-[#f3e8ff]/70 leading-relaxed mb-4">
                  Embracing modern engineering approaches and flexible teamwork that guide day-to-day 
                  decisions and provide a common language to communicate through performance.
                </p>
                <div className="pt-3 border-t border-[#f3e8ff]/10 text-xs text-[#ff6b00] font-semibold">
                  Adaptive Innovation
                </div>
              </div>
            </motion.div>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.3}>
            <motion.div 
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-[#260045] border border-[#f3e8ff]/10 flex flex-col justify-between h-full group transition-all duration-300 overflow-hidden"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#390066]">
                <Image
                  src="/media/Gemini_Generated_Image_xsgs5ixsgs5ixsgs.png"
                  alt="Corporate Integrity and Dedication"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff5b00] text-white flex items-center justify-center font-black shadow-md">
                    <Shield className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold text-white mb-2">Integrity First</h3>
                <p className="text-xs text-[#f3e8ff]/70 leading-relaxed mb-4">
                  Reaching the right decisions faster with absolute transparency in actions and motives. 
                  Living by "Walk the talk" and fostering true comradeship & brotherhood.
                </p>
                <div className="pt-3 border-t border-[#f3e8ff]/10 text-xs text-[#ff6b00] font-semibold">
                  Trust & Transparency
                </div>
              </div>
            </motion.div>
          </RevealOnScroll>

        </div>

        {/* Leadership Spotlight with High-Res Executive Portraits from media */}
        <RevealOnScroll direction="up" delay={0.35}>
          <div className="p-8 sm:p-10 rounded-3xl bg-[#260045] border border-[#f3e8ff]/10">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold text-[#ff6b00] uppercase tracking-wider">Qatar Executive Leadership</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">Guiding Precision & Vision</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="flex items-center gap-5 p-5 rounded-2xl bg-[#390066] border border-[#f3e8ff]/10">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-[#f3e8ff]/20 shadow-md bg-white">
                  <Image
                    src="/media/md-somun-abdul.jpg"
                    alt="Md. Somun Abdul - Managing Director"
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Md. Somun Abdul</h4>
                  <p className="text-xs text-[#ff6b00] font-semibold mt-0.5">Managing Director</p>
                  <p className="text-xs text-[#f3e8ff]/60 mt-1">Overall corporate leadership, strategic vision, and operations in Qatar.</p>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 rounded-2xl bg-[#390066] border border-[#f3e8ff]/10">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-[#f3e8ff]/20 shadow-md bg-white">
                  <Image
                    src="/media/omar-faruk.jpg"
                    alt="Omar Faruk - Operational Supervisor"
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Omar Faruk</h4>
                  <p className="text-xs text-[#ff6b00] font-semibold mt-0.5">Operational Supervisor</p>
                  <p className="text-xs text-[#f3e8ff]/60 mt-1">On-site technical supervision, trade crew management, and QHSE compliance.</p>
                </div>
              </div>

            </div>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
}
