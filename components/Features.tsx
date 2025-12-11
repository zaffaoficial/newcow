import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="beneficios" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Tudo o que você precisa para <span className="text-brand-accent">focar no essencial</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Esqueça a burocracia de alugar salas comerciais. No NewCow, cuidamos de toda a infraestrutura 
            para que você use sua energia apenas para crescer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <div 
              key={index}
              className="p-8 bg-brand-dark border border-brand-gray rounded-sm hover:border-brand-accent/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="w-14 h-14 bg-brand-gray rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-accent group-hover:text-brand-black transition-colors text-white">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;