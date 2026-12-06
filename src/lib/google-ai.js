import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Google Generative AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Supported Gemini models configurable via environment variables
 */
export const GEMINI_MODELS = {
  FLASH: process.env.GEMINI_MODEL || "gemini-3.8-flash",
  FLASH_LITE: process.env.GEMINI_LITE_MODEL || "gemini-3.1-flash-lite",
};

const DEFAULT_GEMINI_MODEL = GEMINI_MODELS.FLASH;

/**
 * Get Google Generative AI model instance with automatic fallback to Flash Lite
 * @param {string} modelName - Primary model name (default: process.env.GEMINI_MODEL || "gemini-3.8-flash")
 * @param {string} fallbackModelName - Fallback model name (default: process.env.GEMINI_LITE_MODEL || "gemini-3.1-flash-lite")
 * @returns {Object} Model wrapper with generateContent
 */
export function getGenerativeModel(
  modelName = DEFAULT_GEMINI_MODEL,
  fallbackModelName = GEMINI_MODELS.FLASH_LITE
) {
  const primaryModel = genAI.getGenerativeModel({ model: modelName });

  return {
    async generateContent(...args) {
      try {
        return await primaryModel.generateContent(...args);
      } catch (primaryError) {
        if (!fallbackModelName || fallbackModelName === modelName) {
          throw primaryError;
        }
        console.warn(
          `Primary Gemini model "${modelName}" failed, falling back to "${fallbackModelName}":`,
          primaryError?.message || primaryError
        );
        const fallbackModel = genAI.getGenerativeModel({
          model: fallbackModelName,
        });
        return await fallbackModel.generateContent(...args);
      }
    },
  };
}

/**
 * Generate content using Google Generative AI
 * @param {string} prompt - Prompt text
 * @param {string} modelName - Primary model name (default: process.env.GEMINI_MODEL || "gemini-3.8-flash")
 * @returns {Promise<string>} Generated text
 */
export async function generateContent(prompt, modelName = DEFAULT_GEMINI_MODEL) {
  const model = getGenerativeModel(modelName);
  const result = await model.generateContent(prompt);
  return result.response.text();
}

/**
 * Get Google Generative AI instance (for advanced usage)
 * @returns {Object} GoogleGenerativeAI instance
 */
export function getGenAIInstance() {
  return genAI;
}

export default genAI;
