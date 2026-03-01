// Type definitions for the Apollo clothing app

export interface Product {
  URL: string;
  DES: string;
  PRICE: string;
  id: string;
}

export interface CartItem {
  image: string;
  price: string;
  description: string;
  size: string;
  quantity: number;
  id?: string;
}

export type RootStackParamList = {
  Home: undefined;
  Solar: undefined;
  Arrivals: undefined;
  Accessories: undefined;
  Brands:undefined;
  StyleMoodBoard:undefined;
  Sale:undefined;
  Search: undefined;
  Footer:undefined;
  AddToBag: {
    image: string;
    price: string;
    description: string;
    id?: string;
  };
  ProductsPage: undefined;
  Cart: undefined;
  WishlistPage: undefined;
  Checkout:undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
