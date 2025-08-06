const { OpenAI } = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Generates a summary and 2-3 tags for a campaign description using OpenAI GPT-3.5.
 * @param {string} description - The campaign description to analyze.
 * @returns {Promise<{summary: string, tags: string[]}>} - JSON with a one-line summary and tags. Returns fallback if LLM fails.
 */
async function getSummaryAndTags(description) {
  if (!description || typeof description !== 'string' || description.trim().length === 0) {
    return { summary: 'Invalid campaign description provided.', tags: ['invalid', 'payload'] };
  }
  try {
    const prompt = `Given the following campaign description, return only a valid JSON object with keys 'summary' (a short one-line summary) and 'tags' (an array of 2-3 relevant tags):\n\n"""${description}"""`;
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful assistant for campaign analysis.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 100
    });
    const content = completion.choices[0].message.content;
    try {
      return JSON.parse(content);
    } catch {
      return { summary: "This is a fallback summary.", tags: ["demo", "fallback"] };
    }
  } catch (err) {
    return { summary: "This is a fallback summary.", tags: ["demo", "fallback"] };
  }
}

module.exports = { getSummaryAndTags };