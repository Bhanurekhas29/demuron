import { apiRequest } from './api.js';
import { API_BASE_URL } from '../config/api.js';

const query = (filters) => new URLSearchParams(Object.entries(filters).filter(([, value]) => value !== '')).toString();

export const listEnquiries = (filters) => apiRequest(`enquiries/index.php?${query(filters)}`);
export const getEnquiry = (id) => apiRequest(`enquiries/index.php?id=${encodeURIComponent(id)}`);
export const setEnquiryStatus = (id, status) => apiRequest('enquiries/status.php', { method: 'POST', body: { id, status } });
export const archiveEnquiry = (id, archived) => apiRequest('enquiries/archive.php', { method: 'POST', body: { id, archived } });
export const deleteEnquiry = (id) => apiRequest('enquiries/delete.php', { method: 'POST', body: { id } });

// Fetched rather than linked, so an expired login shows a message and not a broken file.
export async function exportEnquiries(filters) {
  const response = await fetch(`${API_BASE_URL}/api/enquiries/export.php?${query(filters)}`, { credentials: 'include' });
  if (!response.ok) throw new Error('The Excel file could not be created. Please try again.');
  const name = response.headers.get('Content-Disposition')?.match(/filename="([^"]+)"/)?.[1];
  return { blob: await response.blob(), name };
}
