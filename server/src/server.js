import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';
import { getApplicationRepository } from './models/application.js';

const port = Number(process.env.PORT || 5000);
async function start() {
  if (!process.env.MONGODB_URI) throw new Error('Missing MONGODB_URI. Copy .env.example to .env.');
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  const app = createApp(getApplicationRepository(), () => mongoose.connection.readyState === 1);
  // Localhost only: this demo has no authentication and should not be exposed publicly.
  const server = app.listen(port, '127.0.0.1', () => {
    console.log(`InternTrack API running at http://127.0.0.1:${port}`);
  });
  const shutdown = () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}
start().catch(error => {
  console.error('API startup failed:', error.message);
  process.exit(1);
});
