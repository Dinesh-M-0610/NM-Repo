import type { Product, Order, ReplenishmentRequest } from '../types';

export const initialProducts: Product[] = [
  { id: '1', name: 'PET Bottles', category: 'Packaging', stock: 150, threshold: 50, unit: 'units' },
  { id: '2', name: 'HDPE Containers', category: 'Packaging', stock: 30, threshold: 40, unit: 'units' },
  { id: '3', name: 'PVC Pipes', category: 'Construction', stock: 200, threshold: 30, unit: 'units' },
  { id: '4', name: 'LDPE Film', category: 'Packaging', stock: 45, threshold: 50, unit: 'units' },
  { id: '5', name: 'PP Caps', category: 'Accessories', stock: 300, threshold: 100, unit: 'units' },
  { id: '6', name: 'PS Containers', category: 'Packaging', stock: 25, threshold: 30, unit: 'units' },
  { id: '7', name: 'ABS Pellets', category: 'Raw Material', stock: 80, threshold: 25, unit: 'units' },
  { id: '8', name: 'PE Bags', category: 'Packaging', stock: 500, threshold: 150, unit: 'units' },
];

export const initialOrders: Order[] = [];

export const initialReplenishments: ReplenishmentRequest[] = [];