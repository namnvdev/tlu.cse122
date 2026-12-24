import axios from 'axios';

const endpoint = `${import.meta.env.BASE_URL}/public/data/products.json`;
export async function listProducts(client, signal) {
  if (client === 'axios') {
    const response = await axios.get(endpoint, { signal, headers: { Accept: 'application/json' } });
    return response.data;
  }
  const response = await fetch(endpoint, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload)) throw new Error('API response phải là một danh sách.');
  return payload;
}
