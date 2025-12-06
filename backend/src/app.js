const express = require('express');
const cors = require('cors');
const authRoutes = require('./modules/auth/auth.routes');
const cardRoutes = require('./modules/cards/card.routes');
const transactionRoutes = require('./modules/transactions/transaction.routes');
const adminRoutes = require('./modules/admin/admin.routes');
const errorMiddleware = require('./middleware/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/cards', cardRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorMiddleware);

module.exports = app;
