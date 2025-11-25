import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./config/datasource";
import userRoutes from './routes/userRoutes';
import postRoutes from './routes/postRoutes'
import groupRoutes from './routes/groupRoutes'
import { config } from './config';
import { logger } from './middleware/logger';

const app: express.Application = express();

app.use(logger);
app.use(express.json());
app.use('/api', userRoutes);
app.use('/api', postRoutes)
app.use('/api', groupRoutes)


AppDataSource.initialize()
  .then(() => {
    console.log("Data Source initialized");
    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port}`);
    });
  })
  .catch((err) => console.error(err));