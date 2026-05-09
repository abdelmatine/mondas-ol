import { MOCK_PRODUCTS } from '../../data/products';
import { Product } from '../types';
import { client } from './client';

export const fetchProducts = async (): Promise<Product[]> => {
  await client.get('/products');
  return MOCK_PRODUCTS;
};

export const fetchProductById = async (id: string): Promise<Product | undefined> => {
  await client.get(`/products/${id}`);
  return MOCK_PRODUCTS.find(p => p.id === id);
};
