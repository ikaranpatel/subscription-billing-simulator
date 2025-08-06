const express = require('express');
const router = express.Router();
const subscriptions = require('../data/subscriptions');
const { getSummaryAndTags } = require('../utils/openai');

/**
 * @swagger
 * /api/subscriptions:
 *   post:
 *     summary: Create a new subscription
 *     description: Creates a new donation subscription with AI-generated summary and tags
 *     tags: [Subscriptions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - donorId
 *               - amount
 *               - currency
 *               - interval
 *               - campaignDescription
 *             properties:
 *               donorId:
 *                 type: string
 *                 description: Unique identifier for the donor
 *               amount:
 *                 type: number
 *                 description: Donation amount
 *               currency:
 *                 type: string
 *                 description: Currency code (e.g., USD, EUR)
 *               interval:
 *                 type: string
 *                 description: Billing interval (e.g., monthly, yearly)
 *               campaignDescription:
 *                 type: string
 *                 description: Description of the campaign for LLM analysis
 *     responses:
 *       201:
 *         description: Subscription created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Subscription'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       502:
 *         description: LLM service error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
// Create a new subscription. Expects donorId, amount, currency, interval, and campaignDescription in the body.
// Returns the saved subscription with summary and tags, or an error if input is invalid or LLM fails.
router.post('/', async (req, res) => {
  const requiredFields = ['donorId', 'amount', 'currency', 'interval', 'campaignDescription'];
  const missing = requiredFields.filter(f => !req.body[f]);
  if (missing.length > 0) {
    return res.status(400).json({ error: `Missing required field(s): ${missing.join(', ')}` });
  }
  const { donorId, amount, currency, interval, campaignDescription } = req.body;
  try {
    const { summary, tags } = await getSummaryAndTags(campaignDescription);
    if (!summary || !Array.isArray(tags)) {
      return res.status(502).json({ error: 'Invalid response from LLM (missing summary or tags).' });
    }
    const subscription = {
      donorId,
      amount,
      currency,
      interval,
      campaignDescription,
      createdAt: new Date(),
      summary,
      tags
    };
    subscriptions.push(subscription);
    res.status(201).json(subscription);
  } catch (err) {
    if (err instanceof SyntaxError) {
      return res.status(502).json({ error: 'Failed to parse LLM response as JSON.' });
    }
    res.status(500).json({ error: 'Failed to process subscription.' });
  }
});

/**
 * @swagger
 * /api/subscriptions:
 *   get:
 *     summary: List all subscriptions
 *     description: Returns all current subscriptions
 *     tags: [Subscriptions]
 *     responses:
 *       200:
 *         description: List of subscriptions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Subscription'
 */
// List all current subscriptions. Returns an array of subscription objects.
router.get('/', (req, res) => {
  res.json(subscriptions);
});

/**
 * @swagger
 * /api/subscriptions/{donorId}:
 *   delete:
 *     summary: Cancel a subscription
 *     description: Cancels a subscription by donor ID
 *     tags: [Subscriptions]
 *     parameters:
 *       - in: path
 *         name: donorId
 *         required: true
 *         schema:
 *           type: string
 *         description: The donor ID
 *     responses:
 *       200:
 *         description: Subscription cancelled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 subscription:
 *                   $ref: '#/components/schemas/Subscription'
 *       404:
 *         description: Subscription not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
// Delete a subscription by donorId. Returns the removed subscription or an error if not found.
router.delete('/:donorId', (req, res) => {
  const { donorId } = req.params;
  const index = subscriptions.findIndex(sub => sub.donorId === donorId);
  if (index === -1) {
    return res.status(404).json({ error: 'Subscription not found.' });
  }
  const [removed] = subscriptions.splice(index, 1);
  res.json({ message: 'Subscription cancelled.', subscription: removed });
});

module.exports = router;