/**
 * Mock Data Enrichment Service (simulating Clearbit / Apollo)
 */
export async function enrichLead(email, companyDomain) {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 800));

  // A basic deterministic mock based on domain length for demo purposes
  const isEnterprise = companyDomain && companyDomain.length < 8; 
  const isTech = email.includes('tech') || email.includes('io');

  // employees and location are randomized intentionally — this is a mock service
  return {
    employees: isEnterprise ? Math.floor(Math.random() * 5000) + 1000 : Math.floor(Math.random() * 100) + 10,
    industry: isTech ? 'Technology' : 'Manufacturing',
    revenue: isEnterprise ? '$500M+' : '<$10M',
    location: Math.random() > 0.5 ? 'US' : 'EMEA',
    enriched_at: new Date().toISOString()
  };
}

/**
 * Mock AI Layer (simulating OpenAI extraction)
 * Separated from routing logic per requirements.
 */
export async function extractAITags(payload, enrichedData) {
  await new Promise(resolve => setTimeout(resolve, 600));

  const text = `${payload.title} at ${payload.company} - ${payload.source}`;
  
  let urgency = 'Low';
  let intent = 'Browsing';

  if (text.toLowerCase().includes('demo') || text.toLowerCase().includes('pricing')) {
    urgency = 'High';
    intent = 'Buying';
  }

  if (payload.title && (payload.title.toLowerCase().includes('vp') || payload.title.toLowerCase().includes('director'))) {
    urgency = 'Medium';
  }

  return {
    ai_urgency: urgency,
    ai_intent: intent,
    ai_summary: `Prospect is a ${payload.title || 'user'} at a ${enrichedData.employees} person company.`
  };
}
