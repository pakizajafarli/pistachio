import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8008', 
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});


export const productService = {
  
  getAllProducts: () => api.get('/products.php'),
  
  
  getProductById: (id) => api.get(`/product_detail.php?id=${id}`),
  sendSuggestion: (formData) => api.post('/insert_teklif.php', formData)
};

export default api;