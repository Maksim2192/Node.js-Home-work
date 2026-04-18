import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import { errors } from 'celebrate';
import { connectMongoDB } from './db/connectMongoDB.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import studentsRoutes from "./routes/studentsRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from 'cookie-parser';


const app = express();
const PORT = process.env.PORT ?? 3030;

app.use(cors());

app.use(logger);
app.use(express.json({
  type: ['application/json', 'application/vnd.api+json'],
  limit: '100kb',
}));

app.use(cookieParser);

app.use(authRoutes);

app.use(studentsRoutes);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

app.get('/ping', (req, res) => {
  res.json({ ok: true });
});

await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});