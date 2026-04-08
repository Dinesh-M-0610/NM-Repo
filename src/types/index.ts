export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  threshold: number;
  unit: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  status: 'Completed' | 'Low Stock';
  createdAt: string;
}

export interface ReplenishmentRequest {
  id: string;
  productId: string;
  productName: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  requestedAt: string;
  quantityNeeded: number;
}