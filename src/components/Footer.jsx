import React from 'react';
import { Shield, ShieldAlert, Truck, RefreshCw, Star } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 border-t border-neutral-800/80 pt-12 pb-24 md:pb-12 text-neutral-400 text-xs mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* 1. TRUST VALUE PROPOSITIONS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-neutral-800/60 mb-10 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <Shield className="h-6 w-6 text-amber-500 flex-shrink-0" />
            <div>
              <h4 className="font-black uppercase text-white tracking-wider text-[11px]">100% Legal & Safe</h4>
              <p className="text-[10px] text-neutral-500 mt-0.5">Non-firing scaled display toy items</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <Truck className="h-6 w-6 text-amber-500 flex-shrink-0" />
            <div>
              <h4 className="font-black uppercase text-white tracking-wider text-[11px]">Pan-India Logistics</h4>
              <p className="text-[10px] text-neutral-500 mt-0.5">Free insured packaging to your doorstep</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <RefreshCw className="h-6 w-6 text-amber-500 flex-shrink-0" />
            <div>
              <h4 className="font-black uppercase text-white tracking-wider text-[11px]">Secure COD Options</h4>
              <p className="text-[10px] text-neutral-500 mt-0.5">Pay conveniently on delivery</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <Star className="h-6 w-6 text-amber-500 flex-shrink-0" />
            <div>
              <h4 className="font-black uppercase text-white tracking-wider text-[11px]">Premium Die-Cast</h4>
              <p className="text-[10px] text-neutral-500 mt-0.5">Authentic weight, feel, & moving parts</p>
            </div>
          </div>
        </div>

        {/* 2. NAVIGATION COLUMNS SPLIT LINK WHEEL */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Column */}
          <div className="space-y-3 text-center md:text-left">
            <span className="text-sm font-black tracking-tighter text-white uppercase flex items-center justify-center md:justify-start gap-1.5">
              💥 TACTICS <span className="text-amber-500">MINIATURE</span>
            </span>
            <p className="text-neutral-500 text-[11px] leading-relaxed max-w-xs mx-auto md:mx-0">
              India's premier scale collectible engineering hub. We build precise, high-weight diecast metal models for enthusiasts and architectural showcases.
            </p>
          </div>

          {/* Quick Shop Links */}
          <div className="text-center md:text-left">
            <h4 className="font-black text-white uppercase tracking-wider text-[11px] mb-3.5">The Vault</h4>
            <ul className="space-y-2 font-bold text-neutral-400 flex flex-col items-center md:items-start">
              <li><button type="button" onClick={() => onNavigate('home')} className="hover:text-amber-500 transition-colors bg-transparent border-none p-0 cursor-pointer">All Miniatures</button></li>
              <li><button type="button" onClick={() => onNavigate('home')} className="hover:text-amber-500 transition-colors bg-transparent border-none p-0 cursor-pointer">Assault Rifle Collection</button></li>
              <li><button type="button" onClick={() => onNavigate('home')} className="hover:text-amber-500 transition-colors bg-transparent border-none p-0 cursor-pointer">Sidearms & Pistols</button></li>
            </ul>
          </div>

          {/* Customer Service Links */}
          <div className="text-center md:text-left">
            <h4 className="font-black text-white uppercase tracking-wider text-[11px] mb-3.5">Support & Operations</h4>
            <ul className="space-y-2 font-bold text-neutral-400 flex flex-col items-center md:items-start">
              <li><button type="button" onClick={() => onNavigate('account')} className="hover:text-amber-500 transition-colors bg-transparent border-none p-0 cursor-pointer">Track Order Status</button></li>
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:text-amber-500 transition-colors bg-transparent border-none p-0 cursor-pointer">Support Desk Intake</button></li>
              <li><button type="button" onClick={() => onNavigate('faq')} className="hover:text-amber-500 transition-colors bg-transparent border-none p-0 cursor-pointer">Frequently Asked Questions</button></li>
            </ul>
          </div>

          {/* Contact Details & Social Handles (React-safe camelCase SVG Properties) */}
          <div className="text-center md:text-left space-y-3">
            <h4 className="font-black text-white uppercase tracking-wider text-[11px]">Command HQ</h4>
            <p className="text-neutral-500 text-[11px]">
              Bengaluru Tech Hub,<br />
              Karnataka, India — 560001
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4 text-neutral-400 pt-1">
              
              {/* Instagram */}
              <a href="#instagram" aria-label="Instagram Link" className="hover:text-amber-500 transition-colors">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* YouTube */}
              <a href="#youtube" aria-label="YouTube Link" className="hover:text-amber-500 transition-colors">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>

              {/* Twitter / X */}
              <a href="#twitter" aria-label="Twitter X Link" className="hover:text-amber-500 transition-colors">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>

            </div>
          </div>

        </div>

        {/* 3. ARMS ACT SAFETY DISCLOSURE */}
        <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/60 mb-8 flex gap-3 text-neutral-500 text-[11px] leading-relaxed">
          <ShieldAlert className="h-5 w-5 text-neutral-600 flex-shrink-0 mt-0.5" />
          <p>
            <strong>Regulatory Compliance Notice:</strong> All replicas listed across this destination infrastructure are scaled, closed-barrel, completely static, non-firing luxury display miniature collectibles. They do not house striking firing pins or modular compression mechanics, making them completely safe, incapable of projectile propulsion, and fully compliant under Indian Ministry of Home Affairs Arms Act framework boundaries.
          </p>
        </div>

        {/* 4. BASE COPYRIGHT ROW */}
        <div className="border-t border-neutral-800/40 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-neutral-600 text-center">
          <p>© {currentYear} Tactics Miniature Private Limited. All Rights Reserved across global territories.</p>
          <div className="flex flex-wrap justify-center gap-4 font-bold">
            <button type="button" onClick={() => onNavigate('privacy')} className="hover:text-neutral-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Privacy Protocols</button>
            <button type="button" onClick={() => onNavigate('terms')} className="hover:text-neutral-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Terms of Deployment</button>
            <button type="button" onClick={() => onNavigate('refunds')} className="hover:text-neutral-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Refund Framework</button>
          </div>
        </div>

      </div>
    </footer>
  );
}