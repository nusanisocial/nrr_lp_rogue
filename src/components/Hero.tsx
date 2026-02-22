import { ChevronDown } from 'lucide-react';
import { CTA_URL } from '../data/models';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/2026-nissan-rogue-phev_(1).jpg"
          alt="2026 Nissan Rogue"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      </div>

      <div className="absolute top-0 left-0 w-1 h-full bg-[#C3002F]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C3002F]" />
            <span className="text-[#C3002F] text-xs font-bold tracking-[0.3em] uppercase">
              All-New 2026
            </span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight mb-4">
            NISSAN
            <br />
            <span className="text-[#C3002F]">ROGUE</span>
          </h1>

          <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-3 max-w-lg">
            Five bold trims. One unstoppable SUV. Experience the next generation of adventure,
            comfort, and intelligent technology.
          </p>

          <p className="text-white/50 text-sm mb-10 tracking-wide">
            Starting at{' '}
            <span className="text-white font-semibold text-base">$31,490 MSRP</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#C3002F] hover:bg-[#a3001f] text-white font-bold px-10 py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-100 shadow-lg shadow-[#C3002F]/30"
            >
              Shop Inventory
            </a>
            <a
              href="#models"
              className="inline-flex items-center justify-center border border-white/40 hover:border-white text-white font-semibold px-10 py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
            >
              Explore Models
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} />
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-0 max-w-lg">
            {[
              { value: '201', label: 'Horsepower' },
              { value: '39', label: 'Highway MPG' },
              { value: '5', label: 'Trim Levels' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="py-5 px-4 border-t border-white/10 first:border-l-0"
              >
                <div className="text-2xl font-black text-white leading-none">
                  {stat.value}
                  <span className="text-[#C3002F] text-lg">+</span>
                </div>
                <div className="text-white/40 text-xs uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
