import React from 'react';

const Gallery: React.FC = () => {
  return (
    <section id="espaco" className="py-24 bg-brand-black border-y border-brand-gray/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4">
            A Experiência NewCow
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Todo ambiente molda <span className="text-brand-accent">seus resultados.</span>
          </h2>
          
          <div className="max-w-3xl space-y-8 text-lg text-gray-400 leading-relaxed">
            <p>
              Você já notou como o lugar onde você está influencia diretamente na qualidade do que você produz? 
              No NewCow, cada detalhe foi projetado com uma única obsessão: 
              <strong className="text-white"> a sua performance profissional</strong>.
            </p>
            
            <p>
              Não somos apenas um lugar com mesas e cadeiras. Somos o fim do isolamento do home office e a alternativa 
              inteligente aos altos custos fixos de um escritório tradicional. Aqui, você encontra o equilíbrio perfeito entre 
              a privacidade necessária para o trabalho focado e a conexão espontânea que gera novos negócios.
            </p>

            <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 border-l-2 border-brand-accent bg-brand-dark/30 hover:bg-brand-dark transition-colors">
                <h3 className="text-white font-bold text-xl mb-2">Foco Absoluto</h3>
                <p className="text-sm text-gray-500">Áreas projetadas para eliminar distrações quando você precisa entregar o seu melhor.</p>
              </div>
              <div className="p-6 border-l-2 border-brand-accent bg-brand-dark/30 hover:bg-brand-dark transition-colors">
                <h3 className="text-white font-bold text-xl mb-2">Conexão Real</h3>
                <p className="text-sm text-gray-500">Espaços de convivência onde um simples café pode se transformar na sua próxima parceria.</p>
              </div>
              <div className="p-6 border-l-2 border-brand-accent bg-brand-dark/30 hover:bg-brand-dark transition-colors">
                <h3 className="text-white font-bold text-xl mb-2">Profissionalismo</h3>
                <p className="text-sm text-gray-500">Receba seus clientes em um endereço de prestígio que transmite a credibilidade que sua empresa merece.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;