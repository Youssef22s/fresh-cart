export interface categoryType {
  _id: string;
  name: string;
  slug: string;
  image: string;
}
export interface brandType {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface subcategoryType {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface productType {
  sold: number;
  images: string[];
  subcategory: subcategoryType[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  availableColors: string[];
  imageCover: string;
  category: categoryType;
  brand: brandType;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
}
export interface CartResponse {
  _id: string;
  cartOwner: string;
  products: ItemType[];
  totalCartPrice: number;
}

export interface ItemType {
  count: number;
  _id: string;
  product: productType;
  price: number;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}
