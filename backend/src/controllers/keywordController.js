import { generateAIContent } from '../config/openai.js';

export const researchKeywords = async (req, res) => {
  try {
    const { keyword, industry } = req.body;
    
    const prompt = `Research keywords related to "${keyword}" in the ${industry} industry.
    Provide for each keyword: search volume estimate, difficulty level, commercial intent, and related long-tail keywords.
    Format as JSON array.`;
    
    const result = await generateAIContent(prompt, 1200);
    
    res.json({ success: true, keywords: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getKeywordAnalysis = async (req, res) => {
  try {
    const { keyword } = req.query;
    
    const prompt = `Provide detailed analysis for the keyword "${keyword}":
    - Search intent (informational/commercial/transactional)
    - Competitor analysis
    - Trend prediction
    - Best content format recommendations`;
    
    const result = await generateAIContent(prompt, 1000);
    
    res.json({ success: true, analysis: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
