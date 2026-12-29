import { API_BASE_URL } from '../config/api.js';

export async function apiRequest(path, { method = 'GET', body } = {}) {
  const isForm = body instanceof FormData;
  const headers = { 'X-Requested-With': 'XMLHttpRequest' };
  if (body && !isForm) headers['Content-Type'] = 'application/json';

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/${path}`, {
      method,
      credentials: 'include',
      headers,
      body: body && !isForm ? JSON.stringify(body) : body,
    });
  } catch {
    throw new Error('Cannot reach the server. Please try again.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.success) {
    const error = new Error(data?.message || 'Something went wrong. Please try again.');
    error.status = response.status;
    error.errors = data?.errors || {};
    throw error;
  }
  return data;
}
