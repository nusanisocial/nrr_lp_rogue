import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { CTA_URL } from '../data/models';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Models', href: '#models' },
    { label: 'Features', href: '#features' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#1a1a1a] shadow-2xl' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-3">
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-lg tracking-widest uppercase">NISSAN</span>
              <span className="text-[#C3002F] text-xs tracking-[0.2em] uppercase font-medium">
                of Roanoke Rapids
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+12526775679"
              className="flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors"
            >
              <Phone size={14} />
              <span>(252) 677-5679</span>
            </a>
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C3002F] hover:bg-[#a3001f] text-white text-sm font-semibold px-5 py-2.5 transition-colors duration-200 uppercase tracking-wider"
            >
              View Inventory
            </a>
          </div>

          <button
            className="lg:hidden text-white p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#1a1a1a] border-t border-white/10">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-white/80 hover:text-white text-sm font-medium uppercase tracking-wide transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C3002F] text-white text-sm font-semibold px-5 py-3 text-center uppercase tracking-wider mt-2"
            >
              View Inventory
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
