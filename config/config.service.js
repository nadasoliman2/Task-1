 import {config} from 'dotenv'
 import {resolve} from 'node:path';
config({ path:resolve('./config/.env.development') });
export const PORT = process.env.PORT ?? 7000;
export const  DB_NAME = process.env.DB_NAME ?? 'testdb';
export const DB_USER = process.env.DB_USER ?? 'root';
export const DB_PASSWORD = process.env.DB_PASSWORD ?? '';
export const DB_HOST = process.env.DB_HOST ?? '127.0.0.1';
export const DB_PORT = process.env.DB_PORT ?? 3306;
export const DB_URL = process.env.DB_URL 