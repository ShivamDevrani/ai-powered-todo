import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { startAgent } from './agent/todoAgent.js';

const db_url = process.env.DB_URL || 'mongodb://127.0.0.1:27017/todo';

mongoose.connect(db_url, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('Connected to MongoDB successfully!');
    startAgent();
  })
  .catch((err) => {
    console.error('Database connection error:', err.message);
    console.error('Please ensure MongoDB is running or update DB_URL in .env file.');
  });