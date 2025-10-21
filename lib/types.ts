export interface Color {
  name: string;
  value: string;
  available: boolean;
}
export interface Size {
  name: string;
  available: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  colors: Color[];
  sizes: Size[];
  images: string[];
  details: string[];
  tag?: 'New' | 'Sale' | 'Hot' | 'Out of Stock';
}

export interface ProductCardType {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  tag?: 'New' | 'Sale' | 'Hot' | 'Out of Stock' | null;
}