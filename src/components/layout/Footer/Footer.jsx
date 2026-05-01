import { Facebook, Instagram, Youtube, Phone, MapPin, Mail } from "lucide-react";
import { NavLink, Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="pt-10 pb-6 text-gray-300" style={{background:"#1e1e20"}}>
      <div className="mx-auto px-6 max-w-7xl">
        {/* MAIN GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* BRAND – full width on mobile */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <img src="/assets/content/Logo.png" alt="IAIAC" className="mb-3 h-20 md:h-28 object-contain drop-shadow-xl" />
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
              IAIAC is India's leading institute for Artificial Intelligence and Applied Computing, shaping the next generation of AI innovators.
            </p>
            {/* SOCIALS */}
            <div className="flex gap-3 mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-gray-700 hover:bg-[#C89030] hover:text-white rounded-full w-8 h-8 transition">
                <Facebook size={15} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-gray-700 hover:bg-[#C89030] hover:text-white rounded-full w-8 h-8 transition">
                <Instagram size={15} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-gray-700 hover:bg-[#C89030] hover:text-white rounded-full w-8 h-8 transition">
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="flex flex-col items-start">
            <h4 className="mb-3 font-semibold text-white text-sm">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              {[
                { to: "/", label: "Home" },
                { to: "/gallery", label: "AI Studio" },
                { to: "/contact-us", label: "Contact" },
                { to: "/blog", label: "Blogs" },
              ].map((item, i) => (
                <li key={i}>
                  <NavLink to={item.to} className="text-gray-300 hover:text-[#C89030] transition">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div className="flex flex-col items-start">
            <h4 className="mb-3 font-semibold text-white text-sm">Services</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://web.proctur.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#C89030] transition">Faculty Login</a>
              </li>
              <li>
                <a href="https://estudde.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#C89030] transition">Student Login</a>
              </li>
              <li>
                <Link to="/LearnersHub" className="text-gray-300 hover:text-[#C89030] transition">Testimonials</Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-[#C89030] transition">Digital Media</Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-start">
            <h4 className="mb-3 font-semibold text-white text-sm">Contact</h4>
            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Phone size={13} className="shrink-0" style={{color:"#C89030"}} />
                <span>1800 XXX XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={13} className="shrink-0" style={{color:"#C89030"}} />
                <span>info@iaiac.in</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={13} className="shrink-0 mt-0.5" style={{color:"#C89030"}} />
                <span>Plot No.20, Acharya Vihar Square, Near Acharya Vihar Bus Stop, Bhubaneswar – 751022, Odisha</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-8 pt-4 pb-16 md:pb-4 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-center">
            <p className="text-gray-500 text-[10px]">
              © {new Date().getFullYear()} IAIAC. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-[10px] text-gray-300 uppercase tracking-widest font-medium">
              <NavLink to="/privacy-policy" className="text-gray-300 hover:text-[#C89030] transition">Privacy Policy</NavLink>
              <NavLink to="/terms-conditions" className="text-gray-300 hover:text-[#C89030] transition">Terms & Conditions</NavLink>
              <NavLink to="/cookie-policy" className="text-gray-300 hover:text-[#C89030] transition">Cookie Policy</NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
