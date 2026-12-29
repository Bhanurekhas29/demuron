import { apiRequest } from './api.js';

export const getNotifications = () => apiRequest('notifications/index.php');
export const markRead = (body) => apiRequest('notifications/mark-read.php', { method: 'POST', body });
export const search = (q) => apiRequest(`search/index.php?q=${encodeURIComponent(q)}`);
