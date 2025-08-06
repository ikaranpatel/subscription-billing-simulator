require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');
const app = express();
const PORT = 3000;
const { v4: uuidv4 } = require('uuid');

app.use(express.json());

// Swagger UI setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Mount all routes under /api
const subscriptionsRoute = require('./routes/subscriptions');
app.use('/api/subscriptions', subscriptionsRoute);
const transactionsRoute = require('./routes/transactions');
app.use('/api/transactions', transactionsRoute);

const subscriptions = require('./data/subscriptions');
const transactions = require('./data/transactions');

setInterval(() => {
  const now = new Date();
  subscriptions.forEach(sub => {
    transactions.push({
      transactionId: uuidv4(),
      donorId: sub.donorId,
      amount: sub.amount,
      currency: sub.currency,
      date: now,
      type: 'charge',
      description: `Recurring donation for campaign: ${sub.campaignDescription}`
    });
  });
}, 10000);

app.get('/api', (req, res) => {
  res.send('Subscription Billing Simulator API');
});

// 404 handler for invalid route access
app.use((req, res, next) => {
  res.status(404).json({ error: 'Route not found' });
});

// General error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger documentation available at http://localhost:${PORT}/api-docs`);
});