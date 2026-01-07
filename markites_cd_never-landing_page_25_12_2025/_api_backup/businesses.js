// Vercel Serverless Function: GET /api/businesses
// List all business profiles from AWS API with optional filtering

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

  try {
    const { category, country, limit = 50, offset = 0 } = req.query;

    // Fetch all businesses from AWS API
    const response = await fetch(AWS_API_URL, { cache: 'no-store' });
    
    if (!response.ok) {
      throw new Error(`AWS API returned ${response.status}`);
    }

    const apiData = await response.json();

    if (!apiData.success || !apiData.data) {
      throw new Error('Invalid response from AWS API');
    }

    let businesses = apiData.data;

    // Apply filters (case-insensitive)
    if (category) {
      businesses = businesses.filter(b => 
        b.category?.toLowerCase().includes(category.toLowerCase())
      );
    }
    if (country) {
      businesses = businesses.filter(b => 
        b.country?.toLowerCase().includes(country.toLowerCase())
      );
    }

    // Apply pagination
    const limitNum = parseInt(limit);
    const offsetNum = parseInt(offset);
    const paginatedData = businesses.slice(offsetNum, offsetNum + limitNum);

    return res.status(200).json({
      success: true,
      data: paginatedData.map(business => ({
        id: business.id,
        kiteId: business.kiteId,
        name: business.name,
        description: business.description,
        logo: business.logo,
        category: business.category,
        country: business.country,
        createdAt: business.created_at || business.createdAt,
      })),
      pagination: {
        limit: limitNum,
        offset: offsetNum,
        total: businesses.length
      }
    });

  } catch (error) {
    console.error('Error fetching businesses:', error);
    return res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch businesses' 
    });
  }
}

