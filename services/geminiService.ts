
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Fix: Use process.env.API_KEY directly without fallbacks as per guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateBlogPost(topic: string): Promise<{ title: string; content: string; excerpt: string }> {
    try {
      // Fix: Use ai.models.generateContent and responseSchema for structured output
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write a professional healthcare blog post about: ${topic}. 
        Return it as a JSON object with keys "title", "content" (markdown format), and "excerpt" (one sentence).`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              excerpt: { type: Type.STRING }
            },
            required: ["title", "content", "excerpt"]
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      return {
        title: data.title || topic,
        content: data.content || 'Content generation failed.',
        excerpt: data.excerpt || 'Excerpt generation failed.'
      };
    } catch (error) {
      console.error('Error generating blog post:', error);
      throw error;
    }
  }

  async optimizeSEO(content: string): Promise<{ metaTitle: string; metaDescription: string }> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create SEO meta title and description for this content: ${content.substring(0, 500)}.
        Return it as JSON with keys "metaTitle" and "metaDescription".`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              metaTitle: { type: Type.STRING },
              metaDescription: { type: Type.STRING }
            },
            required: ["metaTitle", "metaDescription"]
          }
        }
      });
      const data = JSON.parse(response.text || '{}');
      return {
        metaTitle: data.metaTitle || '',
        metaDescription: data.metaDescription || ''
      };
    } catch (error) {
      console.error('Error optimizing SEO:', error);
      throw error;
    }
  }
}
