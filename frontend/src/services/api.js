const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed. Please try again.");
  }
  return data;
}

export function fetchProducts(filters = {}, signal) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== "" && value !== undefined && value !== null) {
      params.set(key, value);
    }
  });
  const query = params.toString();
  return request(`/products${query ? `?${query}` : ""}`, { signal });
}

export function fetchCategories(signal) {
  return request("/products/categories", { signal });
}

export function fetchProduct(id, signal) {
  return request(`/products/${id}`, { signal });
}

export function createOrder(payload) {
  return request("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchOrder(id, signal) {
  return request(`/orders/${id}`, { signal });
}
