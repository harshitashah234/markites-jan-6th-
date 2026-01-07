// Vercel Serverless Function: GET /api/business/:kiteId
// Extracts a single business profile by kiteId from AWS API

const AWS_API_URL = 'https://0n9knrzgrd.execute-api.us-east-1.amazonaws.com/dev/api/businesses';

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { kiteId } = req.query;

  if (!kiteId) {
    return res.status(400).json({ success: false, error: 'kiteId is required' });
  }

  try {
    // Fetch all businesses from AWS API
    const response = await fetch(AWS_API_URL, { cache: 'no-store' });
    
    if (!response.ok) {
      throw new Error(`AWS API returned ${response.status}`);
    }

    const apiData = await response.json();

    if (!apiData.success || !apiData.data) {
      throw new Error('Invalid response from AWS API');
    }

    // Find the business by kiteId (case-insensitive)
    const business = apiData.data.find(
      (b) => b.kiteId?.toLowerCase() === kiteId.toLowerCase()
    );

    if (!business) {
      return res.status(404).json({ 
        success: false, 
        error: 'Business not found' 
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        id: business.id,
        kiteId: business.kiteId,
        name: business.name,
        description: business.description,
        logo: business.logo,
        category: business.category,
        country: business.country,
        createdAt: business.created_at || business.createdAt,
      }
    });

  } catch (error) {
    console.error('Error fetching business:', error);
    return res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch business profile' 
    });
  }
}

