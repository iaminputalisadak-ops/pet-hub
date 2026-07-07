const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

export const api = {
  getCategories: (parentOnly = false) =>
    request(`/categories${parentOnly ? '?parent_only=1' : ''}`),

  getCategory: (slug) => request(`/categories/${slug}`),

  getPosts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/posts${query ? `?${query}` : ''}`);
  },

  getPost: (slug) => request(`/posts/${slug}`),

  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products${query ? `?${query}` : ''}`);
  },

  getFaqs: (page = 'home') => request(`/faqs?page=${page}`),

  subscribeNewsletter: (email) =>
    request('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  submitContact: (formData) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    }),
};
