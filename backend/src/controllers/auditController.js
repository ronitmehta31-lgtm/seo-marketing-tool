import { generateAIContent } from '../config/openai.js';

export const performAudit = async (req, res) => {
  try {
    const { website } = req.body;
    
    const prompt = `Perform a technical SEO audit for ${website}. Check for:
    - Meta tags completeness
    - Header structure (H1, H2, etc.)
    - Mobile responsiveness indicators
    - Internal linking structure
    - XML sitemap presence
    - Robots.txt presence
    - Page speed considerations
    - Schema markup recommendations
    Provide issues found and fixes.`;
    
    const result = await generateAIContent(prompt, 1500);
    
    res.json({ success: true, audit: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAuditReport = async (req, res) => {
  try {
    const { siteId } = req.query;
    
    // In a real app, this would fetch from database
    res.json({ success: true, report: 'Audit report retrieved' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
