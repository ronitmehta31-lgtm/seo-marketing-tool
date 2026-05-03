import { generateAIContent } from '../config/openai.js';

export const trackRankings = async (req, res) => {
  try {
    const { keyword, url } = req.body;
    
    const prompt = `Track SERP ranking for keyword "${keyword}" on ${url}.
    Provide: estimated ranking position, top 10 competitors, search intent, opportunities to rank higher.`;
    
    const result = await generateAIContent(prompt, 1000);
    
    res.json({ success: true, tracking: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCurrentRankings = async (req, res) => {
  try {
    const { siteId } = req.query;
    
    res.json({ success: true, rankings: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
