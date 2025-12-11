import React from 'react';
import { Check } from 'lucide-react';
import { PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="planos" className="py-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Planos para o crescimento <span className="text-brand-accent">do seu negócio</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
             Soluções sob medida para você e sua empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PLANS.map((plan) => (
            <div 
              key={plan.id}
              className={`relative p-8 rounded-sm border transition-all duration-300 flex flex-col h-full ${
                plan.recommended 
                  ? 'bg-brand-black border-brand-accent shadow-2xl shadow-brand-accent/10 transform md:-translate-y-4' 
                  : 'bg-brand-black/50 border-brand-gray hover:border-gray-500'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-brand-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Mais Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm h-12">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                  {plan.period && <span className="text-gray-500 ml-2">{plan.period}</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-300">
                    <Check size={18} className="text-brand-accent mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contato"
                className={`w-full py-4 rounded-sm text-center font-bold text-sm transition-all uppercase tracking-wide ${
                  plan.recommended 
                    ? 'bg-brand-accent text-brand-black hover:bg-brand-accentHover' 
                    : 'bg-white text-brand-black hover:bg-gray-200'
                }`}
              >
                QUERO RECEBER ORÇAMENTO!
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;