export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api/v1',
  publicUrl: import.meta.env.VITE_PUBLIC_URL ?? 'http://localhost:5173/th',
} as const;
