// In-memory storage for transaction logs
const transactions = [];

// Transaction structure example:
// {
//   donorId: string,
//   subscriptionId: string (optional),
//   amount: number,
//   currency: string,
//   date: Date,
//   type: 'charge' | 'refund' | ...,
//   description: string
// }

module.exports = transactions;