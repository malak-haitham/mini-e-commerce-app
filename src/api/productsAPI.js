import api from '../config/axios';

export const createProduct = async (productData) => {
  const response = await api.post('/products', productData);
  return response.data;
};
