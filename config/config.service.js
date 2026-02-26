import dotenv from 'dotenv';
import path from 'path';

export const NODE_ENV = process.env.NODE_ENV;
const envPath = {
    dev : path.resolve('./config/.env.dev'),
    prod : path.resolve('./config/.env.prod'),
};

dotenv.config({path : envPath[NODE_ENV || 'dev']}); 

export const SERVER_PORT = process.env.PORT || 3000 ;
export const DB_URL_LOCAL = process.env.DB_URL_LOCAL || "" ;
export const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY  ;
export const SALT_ROUND = Number(process.env.SALT_ROUND );
export const TOKEN_SIGNATURE = process.env.TOKEN_SIGNATURE  ;

