import React from 'react';

export default function Dashboard() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>SEO Marketing Automation Tool</h1>
      <p>Welcome to your SEO Dashboard</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '30px' }}>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h3>🔗 Backlinks</h3>
          <p>Generate and analyze backlinks</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h3>🔑 Keywords</h3>
          <p>Research and analyze keywords</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h3>📝 Content</h3>
          <p>Generate and optimize content</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h3>🔍 Audit</h3>
          <p>Technical SEO audits</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h3>👥 Competitor</h3>
          <p>Competitor analysis</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h3>📊 SERP</h3>
          <p>Track rankings</p>
        </div>
      </div>
    </div>
  );
}
