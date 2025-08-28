import { Product, Promotion } from '../types';

export const products: Product[] = [
  { id: 1, name: "Vestido Elegante Rosa", price: 89.99, category: "elegante" },
  { id: 2, name: "Vestido Casual Blanco", price: 59.99, category: "casual" },
  { id: 3, name: "Vestido de Noche Negro", price: 129.99, category: "noche" },
  { id: 4, name: "Vestido Floral Primavera", price: 74.99, category: "casual" },
  { id: 5, name: "Vestido Dorado Fiesta", price: 149.99, category: "fiesta" },
  { id: 6, name: "Vestido Minimalista", price: 64.99, category: "elegante" },
  { id: 7, name: "Vestido Vintage Rosa", price: 94.99, category: "vintage" },
  { id: 8, name: "Vestido Satin Champagne", price: 119.99, category: "noche" },
];

export const promotions: Promotion[] = [
  { 
    id: 1, 
    title: "Oferta Especial Primavera", 
    price: 49.99, 
    originalPrice: 79.99 
  },
  { 
    id: 2, 
    title: "Vestido del Día", 
    price: 39.99, 
    originalPrice: 69.99 
  },
  { 
    id: 3, 
    title: "Liquidación Temporada", 
    price: 29.99, 
    originalPrice: 59.99 
  },
];