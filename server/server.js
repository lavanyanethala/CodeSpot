import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import topicRoutes from './routes/topicRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { seedTopics } from './seed/seedTopics.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Mount REST API routes
app.use('/api/topics', topicRoutes);
app.use('/api/ai', aiRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: 'lavanyanethala73_db_user',
    timestamp: new Date().toISOString()
  });
});

async function startServer() {
  await connectDB();
  await seedTopics();

  app.listen(PORT, () => {
    console.log(`[CodeSpot API] Server running on port ${PORT} connecting to lavanyanethala73_db_user`);
  });
}

// Auto-start if invoked directly
if (process.argv[1]?.endsWith('server.js')) {
  startServer();
}

export default app;
