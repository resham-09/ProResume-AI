
import 'dotenv/config'; // Ensures .env variables are loaded for this module
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error(
    'FATAL ERROR: GEMINI_API_KEY not found in process.env. ' +
    'Please ensure it is set in your .env file and that Next.js is loading it. ' +
    'The application may not function correctly with AI features.'
  );
}

export const ai = genkit({
  plugins: [
    googleAI(apiKey ? { apiKey } : {}),
  ],
  // The model here is a default or can be overridden in specific flows/prompts
  // It does not directly relate to the API key issue.
  model: 'googleai/gemini-2.0-flash',
});

