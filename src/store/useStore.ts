import { create } from 'zustand';
import type { Product, Order, ReplenishmentRequest } from '../types';
import { initialProducts, initialOrders, initialReplenishments } from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppState {
  products: Product[];
  orders: Order[];
  replenishments: ReplenishmentRequest[];
  toasts: Toast[];
  activePage: 'dashboard' | 'products' | 'orders' | 'replenishments';
  setActivePage: (page: AppState['activePage']) => void;
  createOrder: (productId: string, quantity: number) => { success: boolean; message: string };
  approveReplenishment: (id: string) => void;
  rejectReplenishment: (id: string) => void;
  addToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: string) => void;
  checkLowStock: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  products: initialProducts,
  orders: initialOrders,
  replenishments: initialReplenishments,
  toasts: [],
  activePage: 'dashboard',

  setActivePage: (page) => set({ activePage: page }),

  addToast: (message, type) => {
    const id = Date.now().toString();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      get().removeToast(id);
    }, 3000);
  },

  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  checkLowStock: () => {
    const { products, addToast } = get();
    const existingLowStockProductIds = new Set(
      get().replenishments
        .filter((r) => r.status === 'Pending')
        .map((r) => r.productId)
    );

    products.forEach((product) => {
      if (product.stock < product.threshold && !existingLowStockProductIds.has(product.id)) {
        const newReplenishment: ReplenishmentRequest = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          productId: product.id,
          productName: product.name,
          status: 'Pending',
          requestedAt: new Date().toISOString(),
          quantityNeeded: product.threshold * 2,
        };
        set((state) => ({
          replenishments: [...state.replenishments, newReplenishment],
        }));
        addToast(`Email sent to Warehouse Manager`, 'info');
      }
    });
  },

  createOrder: (productId, quantity) => {
    const { products, checkLowStock } = get();
    const product = products.find((p) => p.id === productId);

    if (!product) {
      return { success: false, message: 'Product not found' };
    }

    if (quantity > product.stock) {
      get().addToast('Insufficient stock', 'error');
      return { success: false, message: 'Insufficient stock' };
    }

    if (quantity <= 0) {
      return { success: false, message: 'Invalid quantity' };
    }

    const newOrder: Order = {
      id: Date.now().toString(),
      productId,
      productName: product.name,
      quantity,
      status: quantity > product.stock ? 'Low Stock' : 'Completed',
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      orders: [...state.orders, newOrder],
      products: state.products.map((p) =>
        p.id === productId ? { ...p, stock: p.stock - quantity } : p
      ),
    }));

    get().addToast('Order created successfully', 'success');
    checkLowStock();

    return { success: true, message: 'Order created' };
  },

  approveReplenishment: (id) => {
    const { products, addToast } = get();
    const replenishment = get().replenishments.find((r) => r.id === id);

    if (!replenishment) return;

    const product = products.find((p) => p.id === replenishment.productId);
    if (!product) return;

    set((state) => ({
      products: state.products.map((p) =>
        p.id === replenishment.productId
          ? { ...p, stock: p.stock + replenishment.quantityNeeded }
          : p
      ),
      replenishments: state.replenishments.map((r) =>
        r.id === id ? { ...r, status: 'Approved' } : r
      ),
    }));

    addToast('Stock replenished successfully', 'success');
  },

  rejectReplenishment: (id) => {
    const { addToast } = get();

    set((state) => ({
      replenishments: state.replenishments.map((r) =>
        r.id === id ? { ...r, status: 'Rejected' } : r
      ),
    }));

    addToast('Request rejected', 'info');
  },
}));