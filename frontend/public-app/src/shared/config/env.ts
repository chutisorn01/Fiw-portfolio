export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api/v1',
  adminUrl:
    import.meta.env.VITE_ADMIN_URL ?? 'http://localhost:5174/admin/login',
} as const;
