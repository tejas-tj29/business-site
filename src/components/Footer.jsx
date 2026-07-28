// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Yeh animation ke sath upar le jayega
    });
  };

  return (
    <section className="w-full font-sans select-none">
      {/* 🏢 MAIN FOOTER SECTION */}
      <div className="bg-[#1a202c] text-[#f7fafc] py-12 md:py-16 border-b border-b-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 items-start">
            {/* COLUMN 1: Company Profile & Core Details */}
            <div className="space-y-1">
              <Link to="/" onClick={handleScrollToTop} className="inline-block">
                <img
                  src="/Hero/logo2.png"
                  alt="Sarawagi Enterprises Logo"
                  className="px-20 h-12 w-auto"
                />
              </Link>

              <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                <p className="flex items-start gap-2">
                  <span className="mt-1 shrink-0">📍</span>
                  <span>
                    <div className="flex items-center gap-1">
                <span className="text-lg sm:text-xl font-bold text-blue-900 tracking-tight uppercase">
                  Sarawagi
                </span>
                <span className="text-lg sm:text-xl font-bold text-green-700 tracking-tight uppercase">
                  Enterprises
                </span>
              </div>
                    B-14,Begonia Apartment,
                    <br />
                    Ashiana Gardens, Sonari Town, Jamshedpur, East Singhbhum,
                    <br />
                    Jharkhand, India - 831011
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <span>✉️</span>
                  <a
                    href="mailto:sarawgi@hotmail.com"
                    className="text-[#f7fafc] hover:underline"
                  >
                    sarawgi@hotmail.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span>✉️</span>
                  <a
                    href="mailto:support@sarawagienterprises.com"
                    className="text-[#f7fafc] hover:underline"
                  >
                    support@sarawagienterprises.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span>📞</span>
                  <a
                    href="tel:+917209385285"
                    className="text-[#f7fafc] hover:underline"
                  >
                    +91 7209385285
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span>📍</span>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://maps.app.goo.gl/JbzoWRbTjnsb5C2D6"
                    className="text-[#f7fafc] hover:underline font-semibold text-xs uppercase tracking-wide"
                  >
                    Map Direction - Office
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span>📍</span>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://maps.app.goo.gl/tw92sMYVnsJBBvnz9"
                    className="text-[#f7fafc] hover:underline font-semibold text-xs uppercase tracking-wide"
                  >
                    Map Direction - Works and Godown
                  </a>
                </p>
              </div>
            </div>

            {/* COLUMN 2: Quick Links (Site Map Navigation Matrix) */}
            <div className="space-y-3">
              <h4 className="text-white text-sm font-bold tracking-wider uppercase">
                QUICK LINKS
              </h4>
              <hr className="border-slate-700 w-full" />
              <ul className="space-y-2.5 text-sm font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">●</span>
                  <Link
                    to="/"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex flex-col gap-2">
                  {/* Parent Header Item: About Us */}
                  <div className="flex items-center gap-2 font-semibold text-slate-200">
                    <span className="text-[10px] text-slate-500">●</span>
                    About Us
                  </div>

                  {/* Nested Sub-List containing Profile and Clients directly below it */}
                  <ul className="pl-5 flex flex-col gap-2">
                    {/* Sub-item 1: Profile */}
                    <li className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500">●</span>
                      <Link
                        to="/profile"
                        onClick={handleScrollToTop}
                        className="text-slate-300 hover:text-white hover:underline transition-colors capitalize"
                      >
                        profile
                      </Link>
                    </li>

                    {/* Sub-item 2: Clients */}
                    <li className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500">●</span>
                      <Link
                        to="/clients"
                        onClick={handleScrollToTop}
                        className="text-slate-300 hover:text-white hover:underline transition-colors capitalize"
                      >
                        clients
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">●</span>
                  <Link
                    to="/products"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">●</span>
                  <Link
                    to="/contact"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* COLUMN 3: Broad Product Categories */}
            <div className="space-y-3">
              <h4 className="text-white text-sm font-bold tracking-wider uppercase">
                PRODUCT FAMILIES
              </h4>
              <hr className="border-slate-700 w-full" />
              <ul className="space-y-2.5 text-sm text-slate-300 font-medium">
                <li>
                  <Link
                    to="/products"
                    className="hover:text-white hover:underline transition-colors block"
                  >
                    Industrial Control Valves
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className="hover:text-white hover:underline transition-colors block"
                  >
                    Industrial Water Treatment Accessories
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className="hover:text-white hover:underline transition-colors block"
                  >
                    Waterproofing Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className="hover:text-white hover:underline transition-colors block"
                  >
                    Flow Automation & Actuators
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className="hover:text-white hover:underline transition-colors block"
                  >
                    Tile & Stone Adhesives
                  </Link>
                </li>
              </ul>
            </div>

            {/* COLUMN 4: Authorized Distribution Brands (Idea A Core Addition) */}
            <div className="space-y-3">
              <h4 className="text-white text-sm font-bold tracking-wider uppercase">
                OUR PRINCIPLES
              </h4>
              <hr className="border-slate-700 w-full" />
              <ul className="space-y-2.5 text-sm text-slate-300 font-medium">
                <li className="hover:text-white transition-colors cursor-pointer">
                  <Link
                    to="/products/Fouress%20Engineering"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Fouress Engineering(I) Pvt.Ltd.
                  </Link>
                </li>
                <li className="hover:text-white transition-colors cursor-pointer">
                  <Link
                    to="/products/Auma%20India"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Auma India Pvt.Ltd.
                  </Link>
                </li>
                <li className="hover:text-white transition-colors cursor-pointer">
                  <Link
                    to="/products/Amiad%20Filtration"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Amiad Filtration(I) Pvt.Ltd.
                  </Link>
                </li>
                <li className="hover:text-white transition-colors cursor-pointer">
                  <Link
                    to="/products/Ebro%20Armaturen"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Ebro Armaturen
                  </Link>
                </li>
                <li className="hover:text-white transition-colors cursor-pointer">
                  <Link
                    to="/products/J.D.%20Jones"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    J.D Jones & Co. Pvt.Ltd.
                  </Link>
                </li>
                <li className="hover:text-white transition-colors cursor-pointer">
                  <Link
                    to="/products/Fosroc%20Construction%20Chemicals"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    Fosroc Construction Chemicals
                  </Link>
                </li>
                <li className="hover:text-white transition-colors cursor-pointer">
                  <Link
                    to="/products/MYK%20Laticrete"
                    onClick={handleScrollToTop}
                    className="text-slate-300 hover:text-white hover:underline transition-colors"
                  >
                    MYK Laticrete India Pvt.Ltd.
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 🔒 COPYRIGHT LOWER BAR */}
      <div className="bg-[#111827] text-slate-400 py-5 text-sm font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-center sm:text-left text-slate-400">
            © {currentYear} SARAWAGI ENTERPRISES. All industrial rights
            reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
