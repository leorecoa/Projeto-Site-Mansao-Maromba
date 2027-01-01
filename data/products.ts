import { Product, Review } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'tigrinho',
    name: 'Combo Tigrinho',
    description: 'MANGA + MARACUJÁ. ENERGIA INTENSA QUE INCENDEIA A NOITE.',
    price: 89.9,
    volume: '1L',
    type: 'Cocktail Alcoólico Gaseificado',
    image: 'https://i.imgur.com/iFgXsaT.png',
    theme: {
      primary: '#2563eb',
      secondary: '#dbeafe',
      glow: 'rgba(37, 99, 235, 0.12)',
      text: '#0b1220',
      bg: '#ffffff',
    },
  },
  {
    id: 'darkness',
    name: 'Double Darkness',
    description: 'PRETO FOSCO. MISTÉRIO E ELEGÂNCIA PARA O ROLÊ URBANO.',
    price: 99.9,
    volume: '1L',
    type: 'Cocktail Alcoólico Gaseificado',
    image: 'https://i.imgur.com/QKXsWbm.png',
    theme: {
      primary: '#0b1220',
      secondary: '#e2e8f0',
      glow: 'rgba(11, 18, 32, 0.10)',
      text: '#0b1220',
      bg: '#ffffff',
    },
  },
  {
    id: 'pink',
    name: 'Combo Pink',
    description: 'VIBE NEON. ATITUDE QUE BRILHA NO ESCURO DO CLUB.',
    price: 94.9,
    volume: '1L',
    type: 'Cocktail Alcoólico Gaseificado',
    image: 'https://i.imgur.com/FaTOEtC.png',
    theme: {
      primary: '#1d4ed8',
      secondary: '#dbeafe',
      glow: 'rgba(29, 78, 216, 0.12)',
      text: '#0b1220',
      bg: '#ffffff',
    },
  },
  {
    id: 'vodka',
    name: 'Vodka Combo',
    description: 'AZUL E ROSA. O EQUILÍBRIO PERFEITO ENTRE GELO E FOGO.',
    price: 84.9,
    volume: '1L',
    type: 'Cocktail Alcoólico Gaseificado',
    image: 'https://i.imgur.com/U2nL7Mv.png',
    theme: {
      primary: '#0284c7',
      secondary: '#e0f2fe',
      glow: 'rgba(2, 132, 199, 0.12)',
      text: '#0b1220',
      bg: '#ffffff',
    },
  },
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    user: 'Lucas Silva',
    rating: 5,
    comment: 'Melhor combo de SP. Entrega rápida demais!',
    date: '2 dias atrás',
  },
  {
    id: 2,
    user: 'Ana Paula',
    rating: 4,
    comment: 'O Tigrinho é sensacional, voltarei a pedir com certeza.',
    date: '1 semana atrás',
  },
  {
    id: 3,
    user: 'Ricardo',
    rating: 4,
    comment: 'O Double Darkness é o brabo. Visual do site tá animal.',
    date: '1 mês atrás',
  },
];
