import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#163b35] text-[#f7f8f5] border-t border-[#ddede7]/10">
      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex bg-white px-5 py-3 rounded-2xl border border-white/20 shadow-lg hover:scale-[1.02] transition-transform mb-5">
              <Image
                src="/media/yashin-logo.jpg"
                alt="Yashin Facilities Management & Services W.L.L."
                width={225}
                height={75}
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#ddede7]/80 leading-relaxed mb-5 max-w-sm font-normal">
              Yashin Facilities Management & Services W.L.L. — Comprehensive facilities management, electro-mechanical engineering (MEP), 
              fire protection, interior fit-outs, and commercial cleaning in Doha, Qatar.
            </p>
            <div className="text-xs font-bold text-[#d8f36a]">
              Commercial Registration (C.R. No): 191809
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white mb-4">Navigation</h4>
            <ul className="space-y-3 text-xs font-medium text-[#ddede7]/70">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white mb-4">Core Trades</h4>
            <ul className="space-y-3 text-xs font-medium text-[#ddede7]/70">
              <li>MEP Engineering</li>
              <li>Commercial Cleaning</li>
              <li>Fire Protection AMC</li>
              <li>Gypsum Fit-outs</li>
              <li>Manpower Supply</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white mb-4">Doha Headquarters</h4>
            <ul className="space-y-3 text-xs font-medium text-[#ddede7]/70">
              <li>P.O. Box: 6288, Doha, Qatar</li>
              <li>Tel: +974 7771 5332</li>
              <li>Tel: +974 7776 2177</li>
              <li>Email: somuns713@gmail.com</li>
              <li>Managing Director: Md. Somun Abdul</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#ddede7]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#ddede7]/60 gap-4">
          <p>© 2026 Yashin Facilities Management and Services W.L.L. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span>Doha, State of Qatar</span>
            <span>•</span>
            <span>C.R. No: 191809</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
