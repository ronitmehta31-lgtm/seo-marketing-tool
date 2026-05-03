import React, { useState } from 'react';
import { backlinksAPI } from '../services/api.js';

export default function BacklinksPage() {
  const [website, setWebsite] = useState('');
  const [keywords, setKeywords] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await backlinksAPI.generate({ website, keywords });
      setResult(response.data.backlinks);
    } catch (error) {
      setResult('Error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🔗 Backlink Generation</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Website (e.g., example.com)"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          style={{ padding: '10px', marginRight: '10px', width: '200px' }}
        />
        <input
          type="text"
          placeholder="Keywords (comma-separated)"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          style={{ padding: '10px', marginRight: '10px', width: '300px' }}
        />
        <button onClick={handleGenerate} disabled={loading} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      {result && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
          {result}
        </div>
      )}
    </div>
  );
}
