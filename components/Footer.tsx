import React from 'react';
import { MapPin, Mail, Phone, Instagram, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-brand-dark pt-24 pb-10 border-t border-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Pronto para elevar <br/>
              <span className="text-brand-accent">seu nível de trabalho?</span>
            </h2>
            <p className="text-gray-400 mb-12 text-lg">
              Venha tomar um café com a gente. Agende uma visita gratuita e sinta a diferença que um ambiente profissional faz no seu dia.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12 text-center">
              <div className="flex flex-col items-center group">
                <div className="w-14 h-14 bg-brand-black rounded-full flex items-center justify-center text-brand-accent mb-4 group-hover:bg-brand-accent group-hover:text-brand-black transition-all">
                  <MapPin size={24} />
                </div>
                <h4 className="text-white font-bold mb-2">Localização</h4>
                <p className="text-gray-400 text-sm">Rua João Pessoa, 2033<br/>Costa e Silva, Joinville - SC</p>
              </div>

              <div className="flex flex-col items-center group">
                <div className="w-14 h-14 bg-brand-black rounded-full flex items-center justify-center text-brand-accent mb-4 group-hover:bg-brand-accent group-hover:text-brand-black transition-all">
                  <Mail size={24} />
                </div>
                <h4 className="text-white font-bold mb-2">Email</h4>
                <p className="text-gray-400 text-sm">contato@newcow.co</p>
              </div>

              <div className="flex flex-col items-center group">
                <div className="w-14 h-14 bg-brand-black rounded-full flex items-center justify-center text-brand-accent mb-4 group-hover:bg-brand-accent group-hover:text-brand-black transition-all">
                  <Phone size={24} />
                </div>
                <h4 className="text-white font-bold mb-2">Telefone</h4>
                <p className="text-gray-400 text-sm">(47) 99999-9999</p>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-8">
              <a 
                href="https://wa.me/5547999999999" 
                className="px-12 py-4 bg-brand-accent text-brand-black text-lg font-bold rounded-sm shadow-lg hover:shadow-brand-accent/20 hover:bg-brand-accentHover transition-all uppercase tracking-wide"
              >
                AGENDAR VISITA NO WHATSAPP
              </a>

              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:text-brand-accent hover:border-brand-accent transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:text-brand-accent hover:border-brand-accent transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:text-brand-accent hover:border-brand-accent transition-all">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-gray pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} NewCow Coworking. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;