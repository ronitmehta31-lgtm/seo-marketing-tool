import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import './config/database.js';
import backlinksRoutes from './routes/backlinks.js';
import keywordsRoutes from './routes/keywords.js';
import contentRoutes from './routes/content.js';
import auditRoutes from './routes/audit.js';
import competitorRoutes from './routes/competitor.js';
import serpRoutes from './routes/serp.js';

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/backlinks', backlinksRoutes);
app.use('/api/keywords', keywordsRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/competitor', competitorRoutes);
app.use('/api/serp', serpRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.BACKEND_PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 SEO Tool Backend running on port ${PORT}`);
});

export default app;
