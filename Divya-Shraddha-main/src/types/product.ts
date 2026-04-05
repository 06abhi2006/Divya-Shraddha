export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  subcategory?: string;
  in_stock: boolean;
  created_at?: string;
  updated_at?: string;
}
