import express from 'express';
import userRoutes from './routes/userRoutes';
import { config } from './config';
import { logger } from './middleware/logger';

const app: express.Application = express();

app.use(logger);
app.use(express.json());
app.use('/', userRoutes);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
