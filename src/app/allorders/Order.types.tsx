export interface Product {
  _id: string;
  id: string;
  title: string;
  imageCover: string;
  ratingsAverage?: number;
  ratingsQuantity?: number;
}

export interface CartItem {
  _id: string;
  count: number;
  price: number;
  product: Product;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Order {
  _id: string;
  id: number;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  user: User;
  cartItems: CartItem[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  shippingAddress?: {
    city?: string;
    street?: string;
    phone?: string;
  };
}