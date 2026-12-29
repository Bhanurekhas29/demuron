// The one base URL for API calls and uploaded images.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.DEV ? 'http://localhost:8000' : '');

export const mediaUrl = (path) => (path ? `${API_BASE_URL}/${path}` : '');
