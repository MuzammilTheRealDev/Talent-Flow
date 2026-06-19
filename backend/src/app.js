import { configDotenv } from 'dotenv';
import express from 'express'
import connectDB from './db/db.js';
configDotenv();

const app = express();

connectDB();

export default app;