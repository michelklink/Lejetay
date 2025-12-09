import React from 'react';
import { ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { SectionId } from '../types';

const Hero: React.FC = () => {
  return (
    <section
      id={SectionId.HOME}
      className="relative text-white pt-24 pb-28 md:pt-32 md:pb-40 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2626&auto=format&fit=crop" 
          alt="Les Menuires Ski Resort" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/75 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-white/90 uppercase bg-white/10 rounded-full backdrop-blur-sm border border-white/20">
              Les Menuires · Les 3 Vallées
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white shadow-sm">
              Appartement Jetay <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-white">
                Comfort aan de piste
              </span>
            </h1>
            <p className="text-lg md:text-xl text-blue-50 mb-8 max-w-lg leading-relaxed drop-shadow-md">
              Geniet van een onvergetelijke wintersport in ons gezellige appartement voor 5 personen. 
              Direct gelegen aan de piste in de wijk Brelin.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 text-sm font-medium">
               <span className="px-3 py-1.5 rounded-full bg-black/30 border border-white/20 backdrop-blur-md flex items-center gap-2">
                 Max. 5 personen
               </span>
               <span className="px-3 py-1.5 rounded-full bg-black/30 border border-white/20 backdrop-blur-md flex items-center gap-2">
                 Ski-in / Ski-out
               </span>
               <span className="px-3 py-1.5 rounded-full bg-black/30 border border-white/20 backdrop-blur-md flex items-center gap-2">
                 Zuidbalkon
               </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={`#${SectionId.KALENDER}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-full transition-all shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-0.5 border border-transparent"
              >
                Beschikbaarheid & Prijzen
                <ArrowRight size={18} />
              </a>
              <a
                href={`#${SectionId.GALLERY}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full border border-white/30 backdrop-blur-sm transition-all hover:border-white/50"
              >
                Bekijk foto's
                <Info size={18} />
              </a>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                <CheckCircle2 className="text-green-400" size={24} />
                Hoogtepunten
              </h2>
              <ul className="space-y-4">
                {[
                  'Directe toegang tot Les 3 Vallées (600km piste)',
                  'Winkelcentrum en restaurants via lift bereikbaar',
                  'Vernieuwde keuken met vaatwasser & oven',
                  'Prachtig vrij uitzicht op La Masse',
                  'Gratis parkeren voor het gebouw'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-blue-50">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 shrink-0 shadow-lg shadow-green-400/50" />
                    <span className="text-sm leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
