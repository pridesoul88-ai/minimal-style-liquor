
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  badge?: 'Hot' | 'New' | 'Dropshipping';
  description: string;
  year?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  avatar: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}
