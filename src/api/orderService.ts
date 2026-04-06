import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants/config';

export interface OrderData {
  sender_name: string;
  sender_phone: string;
  sender_email: string;
  pickup_address: string;
  pickup_area?: string;
  recipient_name: string;
  recipient_phone: string;
  delivery_address: string;
  delivery_area?: string;
  delivery_notes?: string;
  package_description: string;
  package_size: 'Small' | 'Medium' | 'Large' | 'Extra Large';
  preferred_time: 'Morning (8AM-12PM)' | 'Afternoon (12PM-4PM)' | 'Evening (4PM-8PM)' | 'Anytime';
  additional_notes?: string;
  price?: number;
  distance?: number;
  form_source?: string;
}

export interface OrderResponse {
  success: boolean;
  message: string;
  order_id?: number;
  order_number?: string;
  errors?: Record<string, string[]>;
}

class OrderService {
  async submitOrder(data: OrderData): Promise<OrderResponse> {
    return apiClient.post(API_ENDPOINTS.ORDERS.SUBMIT, data);
  }

  async submitPublicOrder(data: OrderData): Promise<OrderResponse> {
    return apiClient.post(API_ENDPOINTS.ORDERS.SUBMIT_PUBLIC, data);
  }
}

export default new OrderService();
