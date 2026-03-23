export type FabricType = 'Cotton' | 'Silk' | 'Linen' | 'Polyester' | 'Wool' | 'Denim' | 'Velvet';

export interface FabricItem {
  id: string;
  name: string;
  type: FabricType;
  color: string;
  pattern: string;
  gsm: number; // Grams per square meter
  width: number; // in inches
  stockLength: number; // in meters
  costPrice: number; // Cost per meter
  marginPercent: number; // Profit margin percentage
  pricePerMeter: number; // Selling price per meter
  hsnCode?: string; // For Indian GST compliance
  lastUpdated: string;
}

export interface Customer {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  totalOrders: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  fabricId: string;
  fabricName: string;
  quantity: number;
  unitPrice: number; // Price per meter at the time of order
  discountPercent: number; // Discount percentage applied
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  orderDate: string;
}

export interface DashboardStats {
  totalInventoryValue: number;
  totalStockMeters: number;
  activeOrders: number;
  monthlyRevenue: number;
}
