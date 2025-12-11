import { Wifi, Coffee, Users, Lock, Calendar, Printer, Monitor, MapPin } from 'lucide-react';
import { Plan, Feature, Testimonial } from './types';

export const NAV_LINKS = [
  { name: 'Espaço', href: '#espaco' },
  { name: 'Benefícios', href: '#beneficios' },
  { name: 'Planos', href: '#planos' },
  { name: 'Contato', href: '#contato' },
];

export const FEATURES: Feature[] = [
  {
    icon: Wifi,
    title: 'Internet de Alta Performance',
    description: 'Conexão fibra óptica dedicada e redundante. Seu trabalho nunca para, nem a nossa internet.',
  },
  {
    icon: Users,
    title: 'Networking Real',
    description: 'Conecte-se com uma comunidade vibrante de empreendedores, freelancers e criativos.',
  },
  {
    icon: Coffee,
    title: 'Copa & Café Premium',
    description: 'Café moído na hora e áreas de convivência desenhadas para aquelas pausas inspiradoras.',
  },
  {
    icon: Lock,
    title: 'Segurança 24/7',
    description: 'Acesso biométrico e monitoramento constante para você trabalhar com total tranquilidade.',
  },
  {
    icon: Calendar,
    title: 'Salas de Reunião',
    description: 'Espaços equipados para impressionar seus clientes.',
  },
];

export const PLANS: Plan[] = [
  {
    id: 'reuniao',
    name: 'Sala de Reunião',
    price: 'Sob Consulta',
    period: '',
    description: 'Impressione seus clientes em um ambiente profissional, equipado e com serviço de recepção.',
    features: [
      'TV 4K para Apresentações',
      'Wi-Fi Redundante',
      'Lousa de Vidro',
      'Serviço de Copa e Café',
      'Até 12 Pessoas'
    ],
    recommended: false,
  },
  {
    id: 'privativa',
    name: 'Sala Privativa',
    price: 'Sob Consulta',
    period: '',
    description: 'Privacidade total e cultura própria para sua equipe, com toda a infraestrutura inclusa.',
    features: [
      'Acesso 24/7 Exclusivo',
      'Mobiliário Ergonômico',
      'Climatização Própria',
      'Limpeza e Manutenção',
      'Personalização do Espaço'
    ],
    recommended: true,
  },
  {
    id: 'fiscal',
    name: 'Endereço Fiscal',
    price: 'Sob Consulta',
    period: '',
    description: 'Profissionalize seu negócio com um endereço de prestígio sem os custos de um escritório físico.',
    features: [
      'Endereço Comercial e Fiscal',
      'Gestão de Correspondência',
      'Desconto em Salas de Reunião',
      'Recepção de Clientes',
      'Sem Custo de Condomínio'
    ],
    recommended: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Mariana Silva',
    role: 'Designer UX',
    company: 'Freelancer',
    content: 'O NewCow mudou minha produtividade. O ambiente é esteticamente incrível e o networking me trouxe dois novos clientes no primeiro mês.',
    avatarUrl: 'https://picsum.photos/100/100?random=1',
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    role: 'CTO',
    company: 'TechStart',
    content: 'A infraestrutura de internet é impecável. Para nós que trabalhamos com servidores remotos, estabilidade é tudo. Aqui encontramos isso.',
    avatarUrl: 'https://picsum.photos/100/100?random=2',
  },
  {
    id: '3',
    name: 'Fernanda Lima',
    role: 'Advogada',
    company: 'Lima Advocacia',
    content: 'As salas de reunião são perfeitas para receber clientes. Passa uma imagem profissional que o home office não conseguia entregar.',
    avatarUrl: 'https://picsum.photos/100/100?random=3',
  },
];