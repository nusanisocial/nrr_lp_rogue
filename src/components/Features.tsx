import { Shield, Navigation, Zap, Smartphone, Award, Layout } from 'lucide-react';
import { keyFeatures } from '../data/models';

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  shield: Shield,
  navigation: Navigation,
  zap: Zap,
  smartphone: Smartphone,
  award: Award,
  layout: Layout,
};

export default function Features() {
  return (
    <section id="features" className="bg-black py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#C3002F]" />
              <span className="text-[#C3002F] text-xs font-bold tracking-[0.3em] uppercase">
                Technology
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Engineered for
              <br />
              <span className="text-[#C3002F]">Every Journey</span>
            </h2>
          </div>
          <div>
            <p className="text-white/50 text-lg leading-relaxed">
              The 2026 Rogue is packed with intelligent technology, advanced safety systems, and
              a turbocharged engine that makes every drive more confident, connected, and exciting.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {keyFeatures.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={feature.title}
                className="bg-black p-8 lg:p-10 group hover:bg-[#1a1a1a] transition-colors duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-6 relative">
                  <div className="absolute inset-0 bg-[#C3002F]/10 group-hover:bg-[#C3002F]/20 transition-colors" />
                  <Icon size={22} className="text-[#C3002F] relative z-10" />
                </div>
                <h3 className="text-white font-bold text-lg mb-3 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
          <div className="relative overflow-hidden">
            <img
              src="/D9FB4D5F-CC26-41AB-8A49-A177C6FB8959_pub_th.jpg"
              alt="Rogue Interior"
              className="w-full aspect-video lg:aspect-[4/3] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <p className="text-[#C3002F] text-xs font-bold uppercase tracking-widest mb-1">
                Interior
              </p>
              <p className="text-white font-bold text-xl">Premium Cabin</p>
            </div>
          </div>
          <div className="bg-[#C3002F] p-10 lg:p-14 flex flex-col justify-center">
            <h3 className="text-white font-black text-3xl lg:text-4xl leading-tight mb-6">
              Safety Comes Standard
            </h3>
            <p className="text-white/80 text-base leading-relaxed mb-8">
              Every 2026 Rogue includes Nissan Safety Shield 360®, a comprehensive suite of
              driver-assistance technologies designed to help you see more, react faster, and
              drive with greater confidence.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                'Automatic Emergency Braking',
                'Blind Spot Warning',
                'Lane Departure Warning',
                'Rear Cross Traffic Alert',
                'High Beam Assist',
                'Rear Automatic Braking',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/60 flex-shrink-0" />
                  <span className="text-white/80 text-xs leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
