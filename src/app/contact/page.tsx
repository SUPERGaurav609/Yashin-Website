import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, Clock, CheckCircle2, UserCheck } from "lucide-react";

export const metadata = {
  title: "Contact Us & Direct Inquiries | Yashin Facilities Qatar",
  description: "Official Qatar commercial contact details, C.R. No: 191809, phone numbers, and location for Yashin Facilities Management W.L.L.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#faf8fc]">
      <Navbar />

      {/* Hero Banner with Modern Commercial Complex Headquarters Background */}
      <section className="relative py-14 sm:py-18 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/media/Gemini_Generated_Image_izp3vsizp3vsizp3.png"
            alt="Modern Commercial Headquarters & Operations"
            fill
            priority
            className="object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <span className="px-3.5 py-1.5 rounded-full bg-[#f3e8ff]/20 text-[#ff6b00] text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
              State of Qatar • Commercial Registration: 191809
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
              Contact Our Qatar Operations
            </h1>
            <p className="text-base sm:text-lg text-[#f3e8ff]/80 leading-relaxed font-normal">
              Whether you need rapid site inspection, annual facilities maintenance contracts (AMC),
              or manpower mobilisation across Doha, reach out to our team directly.
            </p>
          </div>
        </div>
      </section>

      {/* Key Company Contact Cards (From Brochure Cover & Back Cover) */}
      <section className="py-14 bg-white border-b border-[#390066]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

            <div className="p-6 rounded-3xl bg-[#faf8fc] border border-[#390066]/10 hover:border-[#390066]/30 hover:shadow-md transition-all">
              <Phone className="w-6 h-6 text-[#390066] mb-3" />
              <h4 className="text-xs font-bold text-[#645b70] uppercase tracking-wider mb-1">Mobile / Hotline</h4>
              <p className="text-base font-bold text-[#390066]">+974 7771 5332</p>
              <p className="text-sm font-semibold text-[#390066]">+974 7776 2177</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#faf8fc] border border-[#390066]/10 hover:border-[#390066]/30 hover:shadow-md transition-all">
              <Mail className="w-6 h-6 text-[#390066] mb-3" />
              <h4 className="text-xs font-bold text-[#645b70] uppercase tracking-wider mb-1">Official Email</h4>
              <p className="text-base font-bold text-[#390066] break-all">info@yashinfacilities.com </p>
              <p className="text-xs text-[#645b70] mt-1">Direct inquiries & tender documents</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#faf8fc] border border-[#390066]/10 hover:border-[#390066]/30 hover:shadow-md transition-all">
              <MapPin className="w-6 h-6 text-[#390066] mb-3" />
              <h4 className="text-xs font-bold text-[#645b70] uppercase tracking-wider mb-1">P.O. Box & Location</h4>
              <p className="text-base font-bold text-[#390066]">P.O. Box: 6288</p>
              <p className="text-xs text-[#645b70] mt-1">Doha, State of Qatar</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#faf8fc] border border-[#390066]/10 hover:border-[#390066]/30 hover:shadow-md transition-all">
              <ShieldCheck className="w-6 h-6 text-[#390066] mb-3" />
              <h4 className="text-xs font-bold text-[#645b70] uppercase tracking-wider mb-1">C.R. Registration</h4>
              <p className="text-base font-bold text-[#390066]">C.R. No: 191809</p>
              <p className="text-xs text-[#645b70] mt-1">Fully registered Qatari W.L.L.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Main Interactive Form */}
      <ContactSection />

      <Footer />
    </main>
  );
}
