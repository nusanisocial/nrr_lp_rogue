import { ArrowRight, MapPin } from 'lucide-react';
import { CTA_URL } from '../data/models';

export default function CTABanner() {
  return (
    <section
      id="contact"
      className="relative bg-[#C3002F] overflow-hidden py-20 lg:py-28"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white/10" />
      <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-white/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-white/60 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              Nissan of Roanoke Rapids
            </p>
            <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-6">
              Your 2026 Rogue
              <br />
              Awaits.
            </h2>
            <p className="text-white/75 text-lg leading-relaxed max-w-md">
              Browse our in-stock 2026 Rogue inventory and find the perfect trim to match your
              lifestyle. Our team is ready to get you behind the wheel today.
            </p>
          </div>

          <div className="lg:pl-12">
            <div className="bg-black/20 backdrop-blur-sm p-8 lg:p-10 border border-white/10">
              <h3 className="text-white font-bold text-xl mb-6">Visit or Shop Online</h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-white/60 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm">Nissan of Roanoke Rapids</p>
                    <p className="text-white/60 text-sm">407 Premier Blvd, Roanoke Rapids, NC 27870</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Sales Hours</p>
                    <p className="text-white/60 text-sm">Mon–Fri: 9am–7pm  |  Sat: 9am–6pm</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-[#C3002F] font-bold px-6 py-4 text-sm uppercase tracking-wider hover:bg-white/90 transition-colors duration-200 group"
                >
                  View Inventory
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
                <a
                  href="tel:+12526775679"
                  className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-bold px-6 py-4 text-sm uppercase tracking-wider hover:border-white hover:bg-white/10 transition-colors duration-200"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
