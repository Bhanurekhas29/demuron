import { apiRequest } from './api.js';

export const listUsers = (query) => apiRequest(`users/index.php?${new URLSearchParams(query)}`);
export const checkUser = (field, value, id) => apiRequest('users/check.php', { method: 'POST', body: { field, value, id } });
export const saveUser = (body) => apiRequest('users/save.php', { method: 'POST', body });
export const setUserStatus = (id, status) => apiRequest('users/status.php', { method: 'POST', body: { id, status } });
export const getBrand = () => apiRequest('public/settings.php');
export const saveBrand = (form) => apiRequest('brand/save.php', { method: 'POST', body: form });
export const getSeo = () => apiRequest('seo/index.php');
export const saveSeo = (body) => apiRequest('seo/save.php', { method: 'POST', body });
export const getEmail = () => apiRequest('email/index.php');
export const saveEmail = (body) => apiRequest('email/save.php', { method: 'POST', body });
export const sendTestEmail = (to) => apiRequest('email/test.php', { method: 'POST', body: { to } });
