import { supabase, isMockMode } from '../lib/supabase';
import { Product, Customer, Order, DashboardStats } from '../types';

// Mock data for development
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Chocolate Truffle',
    category: 'Chocolate',
    price: 250,
    cost_price: 150,
    stock_quantity: 45,
    min_stock_level: 10,
    description: 'Rich dark chocolate truffle with premium cocoa',
    image_url: 'https://images.pexels.com/photos/1055270/pexels-photo-1055270.jpeg',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Gulab Jamun',
    category: 'Indian Sweets',
    price: 120,
    cost_price: 60,
    stock_quantity: 8,
    min_stock_level: 15,
    description: 'Traditional Indian sweet in sugar syrup',
    image_url: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Strawberry Cake',
    category: 'Cakes',
    price: 480,
    cost_price: 280,
    stock_quantity: 12,
    min_stock_level: 5,
    description: 'Fresh strawberry cake with cream frosting',
    image_url: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh@email.com',
    phone: '+91 98765 43210',
    address: '123 MG Road, Bangalore',
    loyalty_points: 150,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya@email.com',
    phone: '+91 87654 32109',
    address: '456 Brigade Road, Bangalore',
    loyalty_points: 75,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

const mockOrders: Order[] = [
  {
    id: '1',
    customer_id: '1',
    customer_name: 'Rajesh Kumar',
    customer_email: 'rajesh@email.com',
    customer_phone: '+91 98765 43210',
    total_amount: 370,
    discount_amount: 20,
    final_amount: 350,
    status: 'completed',
    payment_method: 'card',
    payment_status: 'paid',
    order_items: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

// API Functions
export const api = {
  // Products
  async getProducts(): Promise<Product[]> {
    if (isMockMode) {
      return mockProducts;
    }
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async getProduct(id: string): Promise<Product | null> {
    if (isMockMode) {
      return mockProducts.find(p => p.id === id) || null;
    }
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> {
    if (isMockMode) {
      const newProduct: Product = {
        ...product,
        id: (mockProducts.length + 1).toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      mockProducts.push(newProduct);
      return newProduct;
    }
    
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    if (isMockMode) {
      const index = mockProducts.findIndex(p => p.id === id);
      if (index !== -1) {
        mockProducts[index] = { ...mockProducts[index], ...updates, updated_at: new Date().toISOString() };
        return mockProducts[index];
      }
      throw new Error('Product not found');
    }
    
    const { data, error } = await supabase
      .from('products')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteProduct(id: string): Promise<void> {
    if (isMockMode) {
      const index = mockProducts.findIndex(p => p.id === id);
      if (index !== -1) {
        mockProducts.splice(index, 1);
      }
      return;
    }
    
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  // Customers
  async getCustomers(): Promise<Customer[]> {
    if (isMockMode) {
      return mockCustomers;
    }
    
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async createCustomer(customer: Omit<Customer, 'id' | 'created_at' | 'updated_at'>): Promise<Customer> {
    if (isMockMode) {
      const newCustomer: Customer = {
        ...customer,
        id: (mockCustomers.length + 1).toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      mockCustomers.push(newCustomer);
      return newCustomer;
    }
    
    const { data, error } = await supabase
      .from('customers')
      .insert([customer])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Orders
  async getOrders(): Promise<Order[]> {
    if (isMockMode) {
      return mockOrders;
    }
    
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async createOrder(order: Omit<Order, 'id' | 'created_at' | 'updated_at'>): Promise<Order> {
    if (isMockMode) {
      const newOrder: Order = {
        ...order,
        id: (mockOrders.length + 1).toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      mockOrders.push(newOrder);
      return newOrder;
    }
    
    const { data, error } = await supabase
      .from('orders')
      .insert([{ ...order, order_items: undefined }])
      .select()
      .single();
    
    if (error) throw error;
    
    // Insert order items
    if (order.order_items && order.order_items.length > 0) {
      const orderItems = order.order_items.map(item => ({
        ...item,
        order_id: data.id
      }));
      
      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);
      
      if (itemsError) throw itemsError;
    }
    
    return { ...data, order_items: order.order_items };
  },

  // Dashboard
  async getDashboardStats(): Promise<DashboardStats> {
    if (isMockMode) {
      return {
        total_revenue: 15420,
        total_orders: 48,
        total_customers: mockCustomers.length,
        low_stock_products: 1,
        daily_sales: [
          { date: '2024-01-15', total_sales: 2400, total_orders: 8, total_items: 15, profit: 960 },
          { date: '2024-01-16', total_sales: 1800, total_orders: 6, total_items: 12, profit: 720 },
          { date: '2024-01-17', total_sales: 3200, total_orders: 12, total_items: 24, profit: 1280 },
          { date: '2024-01-18', total_sales: 2800, total_orders: 10, total_items: 18, profit: 1120 },
          { date: '2024-01-19', total_sales: 3600, total_orders: 14, total_items: 28, profit: 1440 },
          { date: '2024-01-20', total_sales: 1620, total_orders: 6, total_items: 11, profit: 648 },
        ],
        top_products: [
          { product_name: 'Chocolate Truffle', quantity_sold: 45, revenue: 11250 },
          { product_name: 'Strawberry Cake', quantity_sold: 28, revenue: 13440 },
          { product_name: 'Gulab Jamun', quantity_sold: 32, revenue: 3840 },
        ]
      };
    }
    
    // In a real implementation, these would be complex queries
    // For now, return mock data even in Supabase mode
    return {
      total_revenue: 15420,
      total_orders: 48,
      total_customers: mockCustomers.length,
      low_stock_products: 1,
      daily_sales: [],
      top_products: []
    };
  }
};