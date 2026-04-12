export type NavLink = {
  id: number;
  text: string;
  url: string;
};

export type Product = {
  id: number | string;
  name: string;
  description: string;
  price: number;
  inStock: boolean;
  category: 'T-Shirt' | 'Jeans' | 'Jacket' | 'Dress' | 'Shoes';
  sizes: string[];
  colors: string[];
  material: string;
  brand: string;
  rating?: number;
  images: string[];
  dateAdded: Date;
};

export type CartItem = {
  id: number | string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  colour: string;
};

export type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address: Address[];
  role: 'customer' | 'admin';
};

export type Address = {
  id: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  phoneNumber: string;
};
