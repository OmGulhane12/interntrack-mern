import express from 'express';
import { applicationsRouter } from './routes/applications.js';

// Dependency injection lets HTTP tests exercise the real routes without needing a database.
export function createApp(repository, isDatabaseReady = () => true) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (req, res) => {
    const ready = isDatabaseReady();
    res.status(ready ? 200 : 503).json({ status: ready ? 'ok' : 'unavailable' });
  });
  app.use('/api/applications', (req, res, next) => {
    if (!isDatabaseReady()) return res.status(503).json({ message: 'Database temporarily unavailable.' });
    next();
  }, applicationsRouter(repository));

  app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON.' });
    if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Request is too large.' });
    if (error.name === 'ValidationError') return res.status(400).json({ message: 'Invalid application details.' });
    console.error(error.name || 'Server error');
    res.status(500).json({ message: 'Unexpected server error. Please try again.' });
  });
  return app;
}
