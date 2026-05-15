const STORAGE_KEY = 'bharat_seller_products';

export function getProducts() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveProduct(product) {
  const products = getProducts();
  const existing = products.findIndex(p => p.id === product.id);
  if (existing >= 0) {
    products[existing] = { ...product, updatedAt: new Date().toISOString() };
  } else {
    products.push({
      ...product,
      id: `prod_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  return products;
}

export function deleteProduct(id) {
  const products = getProducts().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  return products;
}

export function getProductById(id) {
  return getProducts().find(p => p.id === id) || null;
}