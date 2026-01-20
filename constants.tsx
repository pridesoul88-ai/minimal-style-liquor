
import { Product, Review, Brand } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Château Margaux 2015',
    price: 1250,
    category: 'Red Wine',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400',
    badge: 'Hot',
    description: 'A legendary vintage offering unparalleled depth and elegance.',
    year: 2015
  },
  {
    id: '2',
    name: 'The Macallan 18 Years',
    price: 345,
    category: 'Whisky',
    image: 'https://images.unsplash.com/photo-1527281405623-32189530505c?auto=format&fit=crop&q=80&w=400',
    badge: 'Dropshipping',
    description: 'Sherry oak cask matured for an iconic flavor profile.'
  },
  {
    id: '3',
    name: 'Dom Pérignon Vintage',
    price: 280,
    category: 'Champagne',
    image: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&q=80&w=400',
    badge: 'New',
    description: 'The pinnacle of luxury champagne with fine bubbles and floral notes.'
  },
  {
    id: '4',
    name: 'Dalmore King Alexander III',
    price: 215,
    category: 'Whisky',
    image: 'https://images.unsplash.com/photo-1614313511387-1436a4480ebb?auto=format&fit=crop&q=80&w=400',
    description: 'Six different cask finishes for a uniquely complex spirit.'
  },
  {
    id: '5',
    name: 'Louis Latour Montrachet',
    price: 890,
    category: 'White Wine',
    image: 'https://images.unsplash.com/photo-1553077119-e5c94288041f?auto=format&fit=crop&q=80&w=400',
    badge: 'Dropshipping',
    description: 'The world\'s most prestigious white wine.',
    year: 2018
  },
  {
    id: '6',
    name: 'Sassicaia Tenuta San Guido',
    price: 450,
    category: 'Red Wine',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b0ca7df?auto=format&fit=crop&q=80&w=400',
    badge: 'Hot',
    description: 'The original Super Tuscan, rich in character.',
    year: 2019
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Alexander V.',
    rating: 5,
    content: 'Unparalleled selection and white-glove delivery. The Château Margaux was perfection.',
    avatar: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: 'r2',
    author: 'Elena K.',
    rating: 5,
    content: 'The dropshipping model makes these rare bottles surprisingly affordable. Highly recommend!',
    avatar: 'https://picsum.photos/id/65/100/100'
  },
  {
    id: 'r3',
    author: 'Marcus J.',
    rating: 5,
    content: 'A boutique experience online. The packaging was as premium as the whisky inside.',
    avatar: 'https://picsum.photos/id/66/100/100'
  }
];

export const BRANDS: Brand[] = [
  { id: 'b1', name: 'Moët & Chandon', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Moet_et_Chandon_logo.svg/1200px-Moet_et_Chandon_logo.svg.png' },
  { id: 'b2', name: 'The Macallan', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/The_Macallan_logo.png' },
  { id: 'b3', name: 'Hennessy', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Hennessy_Logo.svg/2560px-Hennessy_Logo.svg.png' },
  { id: 'b4', name: 'Petrus', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Petrus_Logo.png' },
];
