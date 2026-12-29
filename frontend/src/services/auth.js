import { apiRequest } from './api.js';

export const login = (username, password) =>
  apiRequest('auth/login.php', { method: 'POST', body: { username, password } });

export const getCurrentAdmin = () => apiRequest('auth/me.php');

export const logout = () => apiRequest('auth/logout.php', { method: 'POST', body: {} });

export const forgotPassword = (email) =>
  apiRequest('auth/forgot-password.php', { method: 'POST', body: { email } });

export const changePassword = (values) =>
  apiRequest('auth/change-password.php', { method: 'POST', body: values });

export const saveTimeFormat = (format) =>
  apiRequest('auth/preferences.php', { method: 'POST', body: { time_format: format } });
