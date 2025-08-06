const express = require('express');
const router = express.Router();
const transactions = require('../data/transactions');

/**
 * @swagger
 * /api/transactions:
 *   get:
 *     summary: List all transactions
 *     description: Returns all transaction logs from simulated recurring donations
 *     tags: [Transactions]
 *     responses:
 *       200:
 *         description: List of transactions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 */
// List all transaction logs.
// Returns an array of transaction objects with transactionId, donorId, amount, currency, and timestamp.
router.get('/', (req, res) => {
  const result = transactions.map(tx => ({
    transactionId: tx.transactionId || tx.id,
    donorId: tx.donorId,
    amount: tx.amount,
    currency: tx.currency,
    timestamp: tx.date || tx.timestamp
  }));
  res.json(result);
});

module.exports = router;