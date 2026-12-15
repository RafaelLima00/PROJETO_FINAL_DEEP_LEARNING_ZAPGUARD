const getConfig = () => ({
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
  API_TIMEOUT: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),
  ENABLE_DEBUG: import.meta.env.VITE_ENABLE_DEBUG === 'true',
});

export const config = getConfig();
