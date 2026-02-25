// Definimos o contrato do que é um Serviço no nosso Spa
export interface SpaService {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: string;
}

// Criamos a nossa "vitrine" de serviços
export const SPA_SERVICES: SpaService[] = [
  {
    id: '1',
    title: 'Banho de Ofurô',
    description: 'Relaxamento profundo com sais e água morna.',
    price: 85.00,
    icon: '🛁',
  },
  {
    id: '2',
    title: 'Tosa Higiênica',
    description: 'Corte focado no conforto e higiene do pet.',
    price: 45.00,
    icon: '✂️',
  },
  {
    id: '3',
    title: 'Spa de Patas',
    description: 'Hidratação profunda das almofadinhas e corte de unhas.',
    price: 30.00,
    icon: '🐾',
  },
  {
    id: '4',
    title: 'Escovação VIP',
    description: 'Remoção de pelos mortos e perfume premium.',
    price: 25.00,
    icon: '🪮',
  },
];