import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Generates a product description using Google Gemini AI
 * @param {string} productName - The name of the product
 * @param {string} category - The category of the product
 * @returns {Promise<string>} The generated description
 */
export const generateProductDescription = async (productName, category) => {
  if (!apiKey) return "Description unavailable (API Key missing).";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, captivating, and professional marketing description (max 2 sentences) for a product named "${productName}" in the category "${category}". keep it in French as this is a French store.`,
    });
    return response.text || "Une description élégante pour ce produit exclusif.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Découvrez l'excellence avec notre nouveau produit phare.";
  }
};

/**
 * Suggests gift ideas based on user query using Google Gemini AI
 * @param {string} query - The user's gift search query
 * @returns {Promise<string>} Suggested gift ideas
 */
export const suggestGiftIdea = async (query) => {
    if (!apiKey) return "Je ne peux pas générer de suggestions pour le moment.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `The user is looking for a gift: "${query}". Suggest 3 specific types of products that would fit this request perfectly. Format as a bulleted list. Language: French.`,
        });
        return response.text || "";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Désolé, une erreur est survenue.";
    }
}
