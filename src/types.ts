import type { ComputedRef, InjectionKey, Ref } from 'vue';

export interface Item {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  description: string;
  isFavorite?: boolean;
  isAdded?: boolean;
  favoriteId?: number;
}

export type Filters = {
  sortBy: string;
  query: string;
};

export type UrlParams = {
  sortBy: string;
  title?: string;
};

export type Favorite = {
  id: number;
  item_id?: number;
  item?: Item;
};

export interface Order {
  id: number;
  totalPrice: number;
  items: Item[];
}

export interface Cart {
  cart: Ref<Item[]>;
  totalPrice: ComputedRef<number>;
  vatPrice: ComputedRef<number>;
  closeDrawer: () => void;
  openDrawer: () => void;
  addToCart: (item: Item) => void;
  removeFromCart: (item: Item) => void;
}

export const cartKey: InjectionKey<Cart> = Symbol('cart');
