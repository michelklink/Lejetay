import React from 'react';
import { Users, BedDouble, Utensils, Wifi, Car, MountainSnow } from 'lucide-react';
import { SectionId } from '../types';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex items-start gap-4 hover:bg-white hover:shadow-md transition-all duration-300">
    <div className="p-2.5 bg-white rounded-lg shadow-sm text-primary shrink-0">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-gray-900 text-sm mb-1">{title}</h3>
      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const ApartmentDetails: React.FC = () => {
  return (
    <section id={SectionId.APPARTEMENT} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Over Appartement Jetay</h2>
          <p className="text-gray-600 text-lg">
            Een praktisch en gezellig ingericht appartement, perfect voor een
            wintersportvakantie. Gelegen in het gebouw 'Jetay' in de wijk Brelin, 
            geniet je van ski-in/ski-out gemak en een prachtig uitzicht.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Indeling & Comfort</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                De woonkamer beschikt over een ruime grijze hoekbank, een gezellige eethoek met houten tafel en banken, 
                en een flatscreen TV. Vanuit de woonkamer stap je direct het balkon op, gelegen op het zuiden met 
                zonovergoten uitzicht op de bergen en pistes.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                De keuken is compleet uitgerust met o.a. een inductiekookplaat, vaatwasser, 
                oven, magnetron, grote koelkast, koffiezetapparaat en waterkoker.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Er is een slaapkamer met een tweepersoonsbed en voldoende kastruimte. 
                Daarnaast is er een aparte slaapcabine met een stevig stapelbed. 
                De badkamer is voorzien van een douche/bad combinatie en wastafelmeubel. Het toilet is apart.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                 <div>
                    <span className="block text-sm text-gray-500 mb-1">Oppervlakte</span>
                    <span className="font-semibold text-gray-900">35 m²</span>
                 </div>
                 <div>
                    <span className="block text-sm text-gray-500 mb-1">Verdieping</span>
                    <span className="font-semibold text-gray-900">Met lift bereikbaar</span>
                 </div>
              </div>
            </div>
            
             {/* Collage of features */}
             <div className="grid grid-cols-2 gap-3 h-64">
                <img 
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop" 
                  alt="Keuken detail" 
                  className="rounded-xl shadow-md w-full h-full object-cover"
                />
                 <img 
                  src="https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=800&auto=format&fit=crop" 
                  alt="Uitzicht bergen" 
                  className="rounded-xl shadow-md w-full h-full object-cover"
                />
             </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <FeatureCard
              icon={<Users size={20} />}
              title="Capaciteit"
              desc="Geschikt voor max. 5 personen. Ideaal voor gezinnen."
            />
            <FeatureCard
              icon={<BedDouble size={20} />}
              title="Slapen"
              desc="1 slaapkamer (2p bed), 1 cabine (stapelbed), eventueel slaapbank."
            />
            <FeatureCard
              icon={<Utensils size={20} />}
              title="Keuken"
              desc="Vaatwasser, oven, magnetron, ruime koelkast, inductie."
            />
            <FeatureCard
              icon={<MountainSnow size={20} />}
              title="Ligging"
              desc="Direct aan de piste (Brelin). Lift naar centrum Croisette."
            />
             <FeatureCard
              icon={<Wifi size={20} />}
              title="Faciliteiten"
              desc="Apart toilet, douche/bad, TV, skiberging, lift in gebouw."
            />
            <FeatureCard
              icon={<Car size={20} />}
              title="Parkeren"
              desc="Grote gratis openbare parkeerplaats direct voor het gebouw."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApartmentDetails;
