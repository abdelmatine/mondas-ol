import { Order } from '../types';
import { client } from './client';
import { MOCK_ORDERS } from '../../data/orders';

export const fetchOrders = async (): Promise<Order[]> => {
  await client.get('/orders');
  return MOCK_ORDERS;
};
