import { generateAIContent } from '../config/openai.js';

export const generateContent = async (req, res) => {
  try {
    const { topic, contentType, keywords, targetAudience } = req.body;
    
    const prompt = `Generate SEO-optimized ${contentType} about "${topic}" for ${targetAudience}.
    Include: engaging introduction, section with ${keywords} naturally integrated, call-to-action, meta description.
    Make it unique and valuable.`;
    
    const result = await generateAIContent(prompt, 2000);
    
    res.json({ success: true, content: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const optimizeContent = async (req, res) => {
  try {
    const { content, targetKeyword, contentType } = req.body;
    
    const prompt = `Optimize this ${contentType} content for the keyword "${targetKeyword}". 
    Provide: improved title, meta description, optimized body content with keyword placement, heading suggestions.
    
    Original Content: ${content}`;
    
    const result = await generateAIContent(prompt, 1500);
    
    res.json({ success: true, optimization: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
