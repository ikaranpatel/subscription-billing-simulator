const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Subscription Billing Simulator API',
      version: '1.0.0',
      description: 'A Node.js Express backend that simulates recurring donation subscriptions with LLM-powered campaign analysis.',
      contact: {
        name: 'API Support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      }
    ],
    components: {
      schemas: {
        Subscription: {
          type: 'object',
          required: ['donorId', 'amount', 'currency', 'interval', 'campaignDescription'],
          properties: {
            donorId: {
              type: 'string',
              description: 'Unique identifier for the donor'
            },
            amount: {
              type: 'number',
              description: 'Donation amount'
            },
            currency: {
              type: 'string',
              description: 'Currency code (e.g., USD, EUR)'
            },
            interval: {
              type: 'string',
              description: 'Billing interval (e.g., monthly, yearly)'
            },
            campaignDescription: {
              type: 'string',
              description: 'Description of the campaign for LLM analysis'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Timestamp when subscription was created'
            },
            summary: {
              type: 'string',
              description: 'AI-generated one-line summary of the campaign'
            },
            tags: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'AI-generated tags for the campaign'
            }
          }
        },
        Transaction: {
          type: 'object',
          properties: {
            transactionId: {
              type: 'string',
              description: 'Unique identifier for the transaction'
            },
            donorId: {
              type: 'string',
              description: 'Donor identifier'
            },
            amount: {
              type: 'number',
              description: 'Transaction amount'
            },
            currency: {
              type: 'string',
              description: 'Currency code'
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              description: 'Transaction timestamp'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message'
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs; 