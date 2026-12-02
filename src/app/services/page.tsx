import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import Image from "next/image";
import { 
  Zap, 
  Droplet, 
  Flame, 
  Layers, 
  Paintbrush, 
  Check, 
  ArrowRight,
  CheckCircle2,
  Wrench,
  Radio,
  Shield
} from "lucide-react";

export const metadata = {
  title: "Services & Capabilities | Yashin Facilities Management W.L.L. Qatar",
  description: "Comprehensive MEP, Civil, Fire Safety, Cleaning, and Manpower solutions extracted directly from Yashin Facilities Management Qatar profile.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#faf8fc]">
      <Navbar />

      {/* Header Banner with Media Backdrop */}
      <section className="relative py-14 sm:py-18 bg-[#260045] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/media/Gemini_Generated_Image_1wf6iz1wf6iz1wf6.png"
            alt="Qatar Engineering Infrastructure & Services"
            fill
            priority
            className="object-cover opacity-50 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#390066]/95 via-[#390066]/70 to-[#390066]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#260045] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <RevealOnScroll direction="up">
            <div className="max-w-3xl">
              <span className="px-3.5 py-1.5 rounded-full bg-[#f3e8ff]/20 text-[#ff6b00] text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
                Qatar Contracting & Facilities Portfolio
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6">
                Complete Services & Trade Capabilities
              </h1>
              <p className="text-base sm:text-lg text-[#f3e8ff]/80 leading-relaxed font-normal">
                Direct technical capabilities, trade breakdowns, and facilities management solutions 
                delivered across residential, commercial, hotel, and institutional properties in the State of Qatar.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* SECTION 1: MEP Engineering */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#390066]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <RevealOnScroll direction="up">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-bold text-[#645b70] uppercase tracking-wider">Division 01 • MEP Systems</span>
                <h2 className="text-3xl sm:text-4xl font-black text-[#390066] mt-2">
                  Electrical & Plumbing Constructions
                </h2>
                <p className="mt-3 text-sm text-[#645b70]">
                  Our expertise covers a wide variety of electro-mechanical designs, high-voltage panel boards, 
                  and comprehensive water distribution networks.
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#f3e8ff] text-[#390066] text-xs font-bold shrink-0">
                <CheckCircle2 className="w-4 h-4" />
                <span>Registered Plumbers & Electricians</span>
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <RevealOnScroll direction="up" delay={0.05}>
              <div className="overflow-hidden rounded-3xl bg-[#faf8fc] border border-[#390066]/8 hover:border-[#390066]/30 hover:bg-[#ffffff] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_sqgdbqsqgdbqsqgd.png"
                    alt="Electrification & Panel Boards"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Residential & Commercial Electrification</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-6">
                    Design, installation, and commissioning of all electrical equipment, distribution transformers, and substations.
                  </p>
                  <ul className="space-y-2 mb-6 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Installation & maintenance of all panel boards</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Stadium & playground high-mast lighting</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Electrical pathways & trunking installations</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Wire fault testing & circuit diagnosis</li>
                  </ul>
                </div>
                <div className="p-8 pt-0">
                  <div className="pt-4 border-t border-[#390066]/8 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#645b70]">Substation Certified</span>
                    <ArrowRight className="w-4 h-4 text-[#390066] group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.1}>
              <div className="overflow-hidden rounded-3xl bg-[#faf8fc] border border-[#390066]/8 hover:border-[#390066]/30 hover:bg-[#ffffff] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_l3ebsjl3ebsjl3eb.png"
                    alt="Plumbing Works"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Domestic & Industrial Plumbing</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-6">
                    Array of registered plumbing services for multi-story towers, hotels, and industrial sites.
                  </p>
                  <ul className="space-y-2 mb-6 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Complete bathroom & sanitary renovations</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Industrial geyser installations & boilers</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Plumbing leak checking & acoustic inspection</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Water saving solutions & pressure boosting</li>
                  </ul>
                </div>
                <div className="p-8 pt-0">
                  <div className="pt-4 border-t border-[#390066]/8 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#645b70]">Leak Proof Certified</span>
                    <ArrowRight className="w-4 h-4 text-[#390066] group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.15}>
              <div className="overflow-hidden rounded-3xl bg-[#faf8fc] border border-[#390066]/8 hover:border-[#390066]/30 hover:bg-[#ffffff] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_xid9epxid9epxid9.png"
                    alt="Pumps & Piping"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Pumps, Piping & Mechanical Maintenance</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-6">
                    Installation and overhaul of booster pumps, check valves, chilled water manifold loops, and piping.
                  </p>
                  <ul className="space-y-2 mb-6 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Industrial water circulating booster pumps</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Flanged check valve & pressure regulator rigging</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Thermal insulation jacketing for cold lines</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Scheduled preventative mechanical servicing</li>
                  </ul>
                </div>
                <div className="p-8 pt-0">
                  <div className="pt-4 border-t border-[#390066]/8 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#645b70]">Heavy MEP Approved</span>
                    <ArrowRight className="w-4 h-4 text-[#390066] group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

      {/* SECTION 2: Fire Safety & Protection Systems */}
      <section className="py-12 sm:py-16 bg-[#faf8fc] border-b border-[#390066]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <RevealOnScroll direction="up">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold text-[#645b70] uppercase tracking-wider">Division 02 • Life Safety</span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#390066] mt-2">
                Fire Alarm & Firefighting Systems
              </h2>
              <p className="mt-3 text-sm text-[#645b70]">
                Ensuring full compliance with Qatar Civil Defense safety codes and life protection standards.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <RevealOnScroll direction="up" delay={0.05}>
              <div className="overflow-hidden rounded-3xl bg-white border border-[#390066]/8 hover:border-[#390066]/30 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-56 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_w7l72cw7l72cw7l7.png"
                    alt="Fire Sprinkler System"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 sm:p-10">
                  <div className="w-12 h-12 rounded-2xl bg-[#f3e8ff] text-[#390066] flex items-center justify-center mb-6">
                    <Flame className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#390066] mb-3">Fire Sprinkler & Hydrant System Installations</h3>
                  <p className="text-sm text-[#645b70] leading-relaxed mb-6">
                    Design and turnkey layout of automated wet and dry fire sprinkler heads, riser pipes, flow switches, and high-volume landing valves.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1d122b]">
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Overhead sprinkler piping</div>
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Fire department connections</div>
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Pressure hydrostatic testing</div>
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Hydraulic flow balancing</div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.1}>
              <div className="overflow-hidden rounded-3xl bg-white border border-[#390066]/8 hover:border-[#390066]/30 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-56 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_ldre5cldre5cldre.png"
                    alt="Smoke Alarm & Beacon Systems"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 sm:p-10">
                  <div className="w-12 h-12 rounded-2xl bg-[#f3e8ff] text-[#390066] flex items-center justify-center mb-6">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#390066] mb-3">Detection Alarms & Maintenance (AMC)</h3>
                  <p className="text-sm text-[#645b70] leading-relaxed mb-6">
                    Optical smoke sensors, heat sensors, manual call break-glass units, emergency strobe lights, and routine statutory compliance audits.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1d122b]">
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Addressable alarm control panels</div>
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Emergency evacuation strobes</div>
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Periodic extinguisher refilling</div>
                    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#390066]" /> Annual Maintenance Contracts (AMC)</div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

      {/* SECTION 3: Civil, Ceilings & Facades */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#390066]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <RevealOnScroll direction="up">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold text-[#645b70] uppercase tracking-wider">Division 03 • Civil & Fit-Out</span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#390066] mt-2">
                Gypsum, Painting, Glazing & Cladding
              </h2>
              <p className="mt-3 text-sm text-[#645b70]">
                Modern architectural finishing for prestigious developments, office fit-outs, and commercial structures.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <RevealOnScroll direction="up" delay={0.05}>
              <div className="overflow-hidden rounded-3xl bg-[#faf8fc] border border-[#390066]/8 hover:border-[#390066]/30 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_3d4a4s3d4a4s3d4a.png"
                    alt="Gypsum & Ceilings"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Architectural Gypsum & False Ceilings</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-4">
                    Fastening wallboards, sheetrock, decorative 3D stepped false ceilings, and acoustic soundproofing panels.
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Framing, drywall & trim</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Geometric ceiling cutouts</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Seamless tape jointing</li>
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.1}>
              <div className="overflow-hidden rounded-3xl bg-[#faf8fc] border border-[#390066]/8 hover:border-[#390066]/30 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_dnvqz2dnvqz2dnvq.png"
                    alt="Painting & Screeding"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Painting & Screeding Waterproofing</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-4">
                    Self-leveling floor screeds, industrial epoxy, anti-slip floor coatings, and membrane roof waterproofing.
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Epoxy floor finishing</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Roof waterproofing membranes</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> High-traffic floor line marking</li>
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.15}>
              <div className="overflow-hidden rounded-3xl bg-[#faf8fc] border border-[#390066]/8 hover:border-[#390066]/30 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_izp3vsizp3vsizp3.png"
                    alt="Glass Glazing & ACP Cladding"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Glass Glazing & ACP Facades</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-4">
                    Aluminium Composite Panel (ACP) exterior envelopment, structural curtain wall glass glazing, and doors.
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> ACP facade cladding panels</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> High-performance curtain walls</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Aluminium doors & windows</li>
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

      {/* SECTION 4: Cleaning, Manpower & Telecom */}
      <section className="py-12 sm:py-16 bg-[#faf8fc] border-b border-[#390066]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <RevealOnScroll direction="up">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold text-[#645b70] uppercase tracking-wider">Division 04 • Facility Care & Workforce</span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#390066] mt-2">
                Hygiene, Manpower Supply & Telecom
              </h2>
              <p className="mt-3 text-sm text-[#645b70]">
                Operational backbone solutions maintaining high standards of workplace hygiene, personnel readiness, and connectivity.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <RevealOnScroll direction="up" delay={0.05}>
              <div className="overflow-hidden rounded-3xl bg-white border border-[#390066]/8 hover:border-[#390066]/30 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_rftpr3rftpr3rftp.png"
                    alt="Corporate Cleaning"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Commercial Cleaning & Sanitization</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-4">
                    Thorough commercial office, residential, and post-construction sanitization using certified eco-friendly chemicals.
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Daily corporate office care</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Deep sanitization protocols</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Post-fitout debris removal</li>
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.1}>
              <div className="overflow-hidden rounded-3xl bg-white border border-[#390066]/8 hover:border-[#390066]/30 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_2rkda02rkda02rkd.png"
                    alt="Manpower Supply"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Skilled Trade Manpower Supply</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-4">
                    Deployment of vetted, safety-briefed trade professionals: certified electricians, plumbers, masons, carpenters, and helpers.
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Certified trade technicians</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Daily safety toolbox briefings</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Flexible short & long-term contracts</li>
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.15}>
              <div className="overflow-hidden rounded-3xl bg-white border border-[#390066]/8 hover:border-[#390066]/30 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group flex flex-col justify-between h-full">
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src="/media/Gemini_Generated_Image_7qhkyl7qhkyl7qhk.png"
                    alt="Satellite Telecom"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#390066] mb-2">Telecommunication & Satellite Services</h3>
                  <p className="text-xs text-[#645b70] leading-relaxed mb-4">
                    Reliable satellite and telecom links for remote sites across Qatar via MSS and quasi-global VSAT antennas.
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1d122b]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Mobile Satellite Services (MSS)</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> Quasi-global VSAT links</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#390066]" /> High-availability remote communications</li>
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
