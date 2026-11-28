export type Department = 'men' | 'women' | 'kids';

export type ProductStyle =
  | 'Winter Tracksuit'
  | 'Polyester Tracksuit'
  | 'Wind Breaker'
  | 'Puffer Jacket'
  | 'Sleeveless Vest'
  | 'Zipper Hoodie';

export interface Product {
  id: string;
  name: string;
  department: Department;
  style: ProductStyle;
  colorway: string;
  price: number;
  compareAtPrice: number;
  discountPercent: number;
  sizes: string[];
  image: string;
  fabric: string;
  fit: string;
  description: string;
  featuredRank: number;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: 'COD' | 'CARD';
  items: {
    name: string;
    size: string;
    quantity: number;
    price: number;
    image: string;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
  statusStep: 1 | 2 | 3 | 4;
  estimatedDelivery: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  department: Department;
  productName: string;
  rating: number;
  comment: string;
  verifiedDate: string;
}
