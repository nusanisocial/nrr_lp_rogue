import { CTA_URL } from '../data/models';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="mb-4">
              <div className="text-white font-bold text-lg tracking-widest uppercase leading-none">
                NISSAN
              </div>
              <div className="text-[#C3002F] text-xs tracking-[0.2em] uppercase font-medium mt-0.5">
                of Roanoke Rapids
              </div>
            </div>
            <p className="text-white/35 text-sm leading-relaxed max-w-xs">
              Your trusted Nissan dealer serving Roanoke Rapids, NC and the surrounding communities.
            </p>
          </div>

          <div>
            <h4 className="text-white/60 text-xs font-bold uppercase tracking-widest mb-4">
              2026 Rogue Trims
            </h4>
            <ul className="space-y-2">
              {['SV', 'Dark Armor', 'Rock Creek', 'Platinum'].map((trim) => (
                <li key={trim}>
                  <a
                    href={CTA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white text-sm transition-colors"
                  >
                    2026 Rogue {trim}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/60 text-xs font-bold uppercase tracking-widest mb-4">
              Dealership
            </h4>
            <ul className="space-y-2 text-white/40 text-sm">
              <li>407 Premier Blvd</li>
              <li>Roanoke Rapids, NC 27870</li>
              <li className="pt-2">
                <a
                  href="tel:+12526775679"
                  className="hover:text-white transition-colors"
                >
                  (252) 677-5679
                </a>
              </li>
              <li>Mon–Fri: 9am–7pm</li>
              <li>Saturday: 9am–6pm</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            &copy; {new Date().getFullYear()} Nissan of Roanoke Rapids. All rights reserved.
          </p>
          <p className="text-white/20 text-xs text-center sm:text-right max-w-md">
            MSRP shown is manufacturer's suggested retail price. Actual prices set by dealer.
            Prices do not include destination, taxes, title, or registration fees.
          </p>
        </div>
      </div>
    </footer>
  );
}
