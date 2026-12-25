export type Product = {
  id: number;
  name: string;
  description: string | null;
  // PostgreSQL decimals arrive as text ("999.99"), so wrap with Number() before calculating.
  price: number | string;
  stock: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

// Response shapes of the backend: the product data is inside "data".
export type ProductResponse = { message: string; data: Product };
export type ProductListResponse = { message: string; count: number; data: Product[] };
