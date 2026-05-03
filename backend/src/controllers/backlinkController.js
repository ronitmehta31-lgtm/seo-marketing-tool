import { generateAIContent } from '../config/openai.js';

export const generateBacklinks = async (req, res) => {
  try {
    const { website, keywords } = req.body;
    
    const prompt = `Generate 5 high-quality backlink opportunities for the website ${website} targeting keywords: ${keywords}. 
    Provide each with: target website, anchor text, relevance score, and why it's a good fit.`;
    
    const result = await generateAIContent(prompt, 1000);
    
    res.json({ success: true, backlinks: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const analyzeBacklinks = async (req, res) => {
  try {
    const { website } = req.body;
    
    const prompt = `Analyze the backlink profile for ${website}. Provide insights on:
    - Backlink quality
    - Domain authority distribution
    - Anchor text diversity
    - Toxic link risks`;
    
    const result = await generateAIContent(prompt, 800);
    
    res.json({ success: true, analysis: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
