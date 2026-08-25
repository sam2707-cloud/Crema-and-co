export type MenuCategory = 
  | 'all'
  | 'hot-brew'
  | 'signature-latte'
  | 'over-ice'
  | 'frappes'
  | 'brownies'
  | 'cookies'
  | 'cupcakes'
  | 'cake-slices'
  | 'add-ons';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryName: string;
  regularPrice?: number;
  largePrice?: number;
  singlePrice?: number;
  description?: string;
  image?: string;
  isPopular?: boolean;
  isSignature?: boolean;
  tags?: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  favoriteItem?: string;
  comment: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'coffee' | 'drinks' | 'bakery' | 'ambiance';
  image: string;
  caption: string;
}

export interface CartItem {
  item: MenuItem;
  size: 'regular' | 'large' | 'single';
  quantity: number;
  addOns: string[];
  totalPrice: number;
}
