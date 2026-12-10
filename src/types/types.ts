export interface Category {
  id: string;
  name: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  vegetarian: boolean;
  allergens: string[];
}

export interface MenuData {
  categories: Category[];
  menuItems: MenuItem[];
}

export interface Quote {
  id: number;
  quote: string;
  author: string;
}
