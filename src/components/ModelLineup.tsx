import { useState } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { rogueModels, CTA_URL } from '../data/models';

export default function ModelLineup() {
  const [activeModel, setActiveModel] = useState(rogueModels[0].id);
  const selected = rogueModels.find((m) => m.id === activeModel) || rogueModels[0];

  return (
    <section id="models" className="bg-[#111111] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C3002F]" />
            <span className="text-[#C3002F] text-xs font-bold tracking-[0.3em] uppercase">
              Lineup
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">
            Choose Your Rogue
          </h2>
          <p className="text-white/50 mt-3 max-w-xl text-lg">
            From the capable S to the refined Platinum — every trim is built for your life.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-12">
          {rogueModels.map((model) => (
            <button
              key={model.id}
              onClick={() => setActiveModel(model.id)}
              className={`relative px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-all duration-200 ${
                activeModel === model.id
                  ? 'bg-[#C3002F] text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {model.id === 'rock-creek' ? 'Rock Creek' : model.id.toUpperCase()}
              {model.badge && activeModel !== model.id && (
                <span className="absolute -top-2 -right-2 bg-[#C3002F] text-white text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-wide leading-none">
                  {model.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-[#1a1a1a] overflow-hidden">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px] overflow-hidden group">
            <img
              key={selected.id}
              src={selected.image}
              alt={selected.name}
              className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
              style={{ objectPosition: selected.id === 's' ? '75% 80%' : '50% 50%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            {selected.badge && (
              <div className="absolute top-6 left-6 bg-[#C3002F] text-white text-xs font-bold px-3 py-1.5 uppercase tracking-widest">
                {selected.badge}
              </div>
            )}
            <div className="absolute bottom-6 left-6">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
                {selected.drivetrain}
              </p>
              <p className="text-white font-semibold text-sm">{selected.mpg} MPG est.</p>
            </div>
          </div>

          <div className="p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="mb-2">
                <p className="text-[#C3002F] text-xs font-bold tracking-widest uppercase mb-1">
                  {selected.tagline}
                </p>
                <h3 className="text-3xl font-black text-white">{selected.name}</h3>
              </div>

              <div className="mt-2 mb-8">
                <span className="text-white/40 text-sm">Starting at </span>
                <span className="text-white font-black text-2xl">
                  ${selected.msrp.toLocaleString()}
                </span>
                <span className="text-white/40 text-xs ml-1">MSRP*</span>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-8">
                {selected.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C3002F] flex-shrink-0" />
                    <span className="text-white/70 text-sm">{h}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="text-white/40 text-xs uppercase tracking-widest mb-4">
                  Key Features
                </p>
                <ul className="space-y-2.5">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        className="text-[#C3002F] flex-shrink-0 mt-0.5"
                      />
                      <span className="text-white/70 text-sm leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C3002F] hover:bg-[#a3001f] text-white font-bold px-8 py-4 text-sm uppercase tracking-widest transition-all duration-200 hover:gap-3 group/btn"
              >
                Shop {selected.id === 'rock-creek' ? 'Rock Creek' : selected.id.toUpperCase()} Inventory
                <ChevronRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        <p className="text-white/25 text-xs mt-4">
          *MSRP excludes destination, taxes, title, and registration fees. Actual pricing may vary.
          Contact Nissan of Roanoke Rapids for current offers.
        </p>
      </div>
    </section>
  );
}
