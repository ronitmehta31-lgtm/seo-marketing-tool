import { generateAIContent } from '../config/openai.js';

export const analyzeCompetitor = async (req, res) => {
  try {
    const { competitorUrl } = req.body;
    
    const prompt = `Analyze the SEO strategy of ${competitorUrl}. Provide:
    - Top performing keywords
    - Content strategy analysis
    - Backlink profile overview
    - Domain metrics estimation
    - On-page SEO strengths and weaknesses
    - Content gaps they haven't addressed
    - Opportunities for outperforming them`;
    
    const result = await generateAIContent(prompt, 1500);
    
    res.json({ success: true, analysis: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCompetitorReport = async (req, res) => {
  try {
    const { competitorId } = req.query;
    
    res.json({ success: true, report: 'Competitor report retrieved' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
