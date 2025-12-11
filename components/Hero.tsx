import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://newcow.co/wp-content/uploads/2024/12/NewCow-salas-privativas-7.jpeg" 
          alt="Coworking com muita luz natural e plantas" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/80 via-brand-black/60 to-brand-black/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <span className="inline-block py-1 px-3 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-bold tracking-widest uppercase mb-6 animate-fade-in-up">
          Um novo jeito de trabalhar
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          Trabalhar bem é viver bem.
        </h1>

        <p className="text-xl md:text-2xl font-bold text-brand-accent mb-6">
          O cowork com mais luz natural de Joinville
        </p>

        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
          Mais do que um escritório, somos um ecossistema projetado para impulsionar sua produtividade, 
          expandir seu networking e elevar o padrão do seu negócio.
        </p>

        <div className="flex justify-center">
          <a 
            href="#contato"
            className="px-10 py-4 bg-brand-accent text-brand-black text-lg font-bold rounded-sm shadow-lg hover:shadow-brand-accent/20 hover:bg-brand-accentHover transition-all uppercase tracking-wide"
          >
            AGENDAR VISITA
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-400">
        <a href="#espaco" aria-label="Scroll down">
          <ChevronDown size={32} />
        </a>
      </div>
    </section>
  );
};

export default Hero;