export interface AppConfig {
  nodeEnv: string;
  port: number;
  apiPrefix: string;
  corsOrigins: string[];
  uploadDir: string;
  maxFileSizeMb: number;
}

export const appConfig = (): { app: AppConfig } => {
  const rawOrigins =
    process.env.CORS_ORIGINS ?? 'http://localhost:5173,http://localhost:5174';
  const corsOrigins = rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0 && origin !== '*');

  return {
    app: {
      nodeEnv: process.env.NODE_ENV ?? 'development',
      port: Number(process.env.PORT ?? 3001),
      apiPrefix: process.env.API_PREFIX ?? 'api/v1',
      corsOrigins,
      uploadDir: process.env.UPLOAD_DIR ?? './uploads',
      maxFileSizeMb: Number(process.env.MAX_FILE_SIZE_MB ?? 5),
    },
  };
};

