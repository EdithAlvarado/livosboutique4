export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Promotion {
  id: number;
  title: string;
  price: number;
  originalPrice?: number;
}