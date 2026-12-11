import React from 'react';
import { Link } from 'react-router-dom';
import ValanamName from './ValanamName';

export default function Footer() {
  const handleVisitClick = () => {
    if (window.location.pathname === '/visit') {
      document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer id="footer" className="bg-gradient-to-b from-[#2c1a0e]/20 to-[#0f0a04] px-6 lg:px-12 pt-12 pb-10 border-t border-royalLine/15">
        <div className="max-w-[1200px] mx-auto">
          {/* Multi-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14 text-left items-start">
            
            {/* Column 1: Brand & Logo */}
            <div className="flex flex-col items-start md:self-center">
              <div className="relative overflow-hidden rounded-full mb-[20px] aspect-square flex-shrink-0" style={{ height: '160px', width: '160px' }}>
                <img
                  src="/valanam-new-logo.png"
                  alt="Valanam™ Kitchen Logo - Café and Restaurant in Hyderabad"
                  className="w-full h-full object-cover scale-[1.35] aspect-square flex-shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="font-playfair text-[1.35rem] tracking-[0.1em] text-parchment leading-tight">
                <ValanamName /> Kitchen
              </div>
              <p className="font-playfair italic text-[0.85rem] text-parchment/60 leading-relaxed mt-[12px] mb-[20px]">
                "Where stories simmer, and flavors linger."
              </p>
              
              {/* Elegant social icons */}
              <div className="flex gap-4 items-center">
                <a
                  href="https://www.instagram.com/valanamhyd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-amber/70 hover:text-parchment transition-colors duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a
                  href="https://maps.app.goo.gl/rNxf2kxKSKkAjF8W6"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps"
                  className="text-amber/70 hover:text-parchment transition-colors duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col items-start">
              <h4 className="font-playfair text-[0.92rem] text-amber tracking-[0.15em] uppercase mb-4 font-medium">
                Quick Links
              </h4>
              <div className="flex flex-col space-y-2.5 text-[0.82rem] tracking-[0.05em]">
                <Link to="/" className="text-parchment/50 hover:text-amber transition-colors duration-300">
                  Home
                </Link>
                <Link to="/gallery" className="text-parchment/50 hover:text-amber transition-colors duration-300">
                  Gallery
                </Link>
                <Link to="/about" className="text-parchment/50 hover:text-amber transition-colors duration-300">
                  About Us
                </Link>
                <Link to="/visit" onClick={handleVisitClick} className="text-parchment/50 hover:text-amber transition-colors duration-300">
                  Visit Us
                </Link>
                <Link to="/ai" className="text-parchment/50 hover:text-amber transition-colors duration-300">
                  Coming Soon
                </Link>
              </div>
            </div>

            {/* Column 3: Visit Valanam */}
            <div className="flex flex-col items-start">
              <h4 className="font-playfair text-[0.92rem] text-amber tracking-[0.15em] uppercase mb-4 font-medium">
                Visit <ValanamName supClassName="-ml-[0.08em]" />
              </h4>
              <p className="font-playfair italic text-[0.85rem] text-parchment/70 leading-relaxed mb-3">
                Vidya Nagar, Vigyanapuri Colony,<br />
                Adikmet, Hyderabad, Telangana 500044
              </p>
              <p className="font-inter text-[0.82rem] text-amber mb-4 block">
                <a href="tel:+919652479494" className="hover:text-parchment transition-colors duration-300">
                  +91 96524 79494
                </a>
              </p>
              <div className="text-[0.78rem] font-inter text-parchment/50 space-y-1">
                <div className="font-playfair italic text-parchment/75 text-[0.82rem] mb-0.5 font-medium">
                  Opening Hours:
                </div>
                <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                  <span>Monday:</span>
                  <span>10:30 AM – 10:30 PM</span>
                  <span>Tuesday:</span>
                  <span>10:30 AM – 10:30 PM</span>
                  <span>Wednesday:</span>
                  <span>10:30 AM – 10:30 PM</span>
                  <span>Thursday:</span>
                  <span>10:30 AM – 10:30 PM</span>
                  <span className="self-start">Friday:</span>
                  <div className="flex flex-col">
                    <span>10:30 AM – 11:00 PM</span>
                    <span className="text-[0.7rem] text-amber font-medium leading-none mt-1">Pizzas Available</span>
                  </div>
                  <span className="self-start">Saturday:</span>
                  <div className="flex flex-col">
                    <span>10:30 AM – 11:00 PM</span>
                    <span className="text-[0.7rem] text-amber font-medium leading-none mt-1">Pizzas Available</span>
                  </div>
                  <span className="self-start">Sunday:</span>
                  <div className="flex flex-col">
                    <span>10:30 AM – 11:00 PM</span>
                    <span className="text-[0.7rem] text-amber font-medium leading-none mt-1">Pizzas Available</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 4: Location Map Preview */}
            <div className="flex flex-col items-start w-full">
              <h4 className="font-playfair text-[0.92rem] text-amber tracking-[0.15em] uppercase mb-4 font-medium">
                Location
              </h4>
              <div className="w-full h-[160px] rounded-[6px] overflow-hidden border border-royalLine/15 relative">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=78.4480,17.4400,78.4580,17.4470&layer=mapnik&marker=17.4435,78.4530"
                  width="100%"
                  height="210px"
                  style={{
                    border: 'none',
                    display: 'block',
                    position: 'absolute',
                    top: '-15px',
                    left: 0,
                    filter: 'sepia(0.4) contrast(0.9) brightness(0.85)',
                  }}
                  loading="lazy"
                  title="Valanam™ Kitchen location"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Subtle Separator */}
          <div className="border-t border-royalLine/10 mt-12 mb-0 max-w-[1200px] mx-auto"></div>

          {/* Bottom Centered Closing Section */}
          <div className="pt-10 pb-4 flex flex-col items-center justify-center text-center w-full">
            <div className="font-playfair italic text-[0.96rem] text-parchment/80 tracking-wide">
              <ValanamName /> Kitchen • Adikmet, Hyderabad
            </div>
            <div className="mt-3 font-inter text-[0.76rem] tracking-[0.05em] uppercase text-parchment/60">
              © <ValanamName /> Kitchen. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
