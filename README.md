# Subscription Billing Simulator

## Project Summary
Subscription Billing Simulator is a Node.js + Express backend that simulates recurring donation subscriptions. It uses OpenAI's GPT-3.5 to analyze campaign descriptions, generating concise summaries and relevant tags for each subscription. The system stores all data in memory and simulates recurring donation transactions at regular intervals.

## Tech Stack
- Node.js
- Express.js
- OpenAI GPT-3.5 (via openai npm package)
- Swagger/OpenAPI 3.0 (via swagger-jsdoc and swagger-ui-express)
- dotenv (for environment configuration)

## Setup Instructions
1. **Clone the repository**
2. **Install dependencies:**
   ```sh
   npm install
   ```
3. **Configure environment variables:**
   - Copy `.env.example` to `.env` and add your OpenAI API key.
4. **Start the server:**
   ```sh
   node index.js
   ```
   Or for development with hot reload:
   ```sh
   npx nodemon index.js
   ```

## API Documentation
**Interactive API Documentation**: Visit `http://localhost:3000/api-docs` to access the complete Swagger UI documentation with:
- Interactive endpoint testing
- Request/response schemas
- Example requests and responses
- Error code documentation

## API Routes
### Add a Subscription
- **POST** `/api/subscriptions`
- **Body:**
  ```json
  {
    "donorId": "string",
    "amount": 25,
    "currency": "USD",
    "interval": "monthly",
    "campaignDescription": "Help us provide clean water to remote villages in Kenya by building sustainable wells and educating communities on hygiene."
  }
  ```
- **Response:** Subscription object with AI-generated summary and tags

### List All Subscriptions
- **GET** `/api/subscriptions`

### Cancel a Subscription
- **DELETE** `/api/subscriptions/:donorId`

### List All Transaction Logs
- **GET** `/api/transactions`

## LLM Usage Explanation
The backend uses OpenAI GPT-3.5 to:
- Generate a concise one-line summary of each campaign description
- Extract 2–3 relevant tags for categorization

### Example Prompt Sent to the LLM
```
Given the following campaign description, provide a 1-line summary and 2-3 relevant tags as a JSON object with keys 'summary' and 'tags' (array of strings):

"""Help us provide clean water to remote villages in Kenya by building sustainable wells and educating communities on hygiene."""
```

### Sample Response from the LLM
```
{
  "summary": "Building sustainable wells to provide clean water in Kenyan villages.",
  "tags": ["clean water", "Kenya", "sustainability"]
}
```

## Example Subscription Input and AI Output
**Input:**
```json
{
  "donorId": "donor123",
  "amount": 25,
  "currency": "USD",
  "interval": "monthly",
  "campaignDescription": "Help us provide clean water to remote villages in Kenya by building sustainable wells and educating communities on hygiene."
}
```

**AI-Generated Output:**
```json
{
  "donorId": "donor123",
  "amount": 25,
  "currency": "USD",
  "interval": "monthly",
  "campaignDescription": "Help us provide clean water to remote villages in Kenya by building sustainable wells and educating communities on hygiene.",
  "createdAt": "2024-06-07T12:00:00.000Z",
  "summary": "Building sustainable wells to provide clean water in Kenyan villages.",
  "tags": ["clean water", "Kenya", "sustainability"]
}
```

## Assumptions and Limitations
- All data is stored in memory; restarting the server will erase all subscriptions and transactions.
- Recurring donations are simulated every 10 seconds for demonstration purposes (not real-world intervals).
- Only one active subscription per donorId is supported (cancellation is by donorId).
- OpenAI API key is required for LLM features; ensure you have sufficient quota.
- No authentication or authorization is implemented.
- This project is for simulation and demonstration purposes only, not for production use.