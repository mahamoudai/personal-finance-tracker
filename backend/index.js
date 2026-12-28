import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import transactionRoutes from './routes/transactions.js';
import uploadRoutes from './routes/upload.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';
import swaggerSpec from './config/swagger.js';


import morgan from 'morgan';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';


import express from 'express';
dotenv.config();
// dotenv.config({ path: './.env' });

const app = express();
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.'
    }
});
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(limiter);


// Swagger Documentation
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// API Routes
app.use('/auth', authRoutes);
app.use('/transactions', transactionRoutes);
app.use('/upload', uploadRoutes);



// Home route
app.get('/', (req, res) => {
    res.send('Personal Finance Tracker API is running!');
});

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is healthy'
    });
});

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer();