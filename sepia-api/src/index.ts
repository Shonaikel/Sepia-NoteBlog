import express from 'express';
import cors from 'cors';
import { routes } from './http/routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares básicos
app.use(cors()); // Permite todas las solicitudes CORS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', routes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

