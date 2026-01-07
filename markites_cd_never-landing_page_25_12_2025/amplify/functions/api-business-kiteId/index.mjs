// AWS Lambda Function: GET /api/business/:kiteId
// Extracts a single business profile by kiteId from AWS API

const AWS_API_URL = 'https://0n9knrzgrd.execute-api.us-east-1.amazonaws.com/dev/api/businesses';

export const handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  // Handle preflight
  if (event.requestContext?.http?.method === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.requestContext?.http?.method !== 'GET') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, error: 'Method not allowed' }),
    };
  }

  // Extract kiteId from path parameters
  const kiteId = event.pathParameters?.kiteId;

  if (!kiteId) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ success: false, error: 'kiteId is required' }),
    };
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
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Business not found',
        }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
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
        },
      }),
    };
  } catch (error) {
    console.error('Error fetching business:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Failed to fetch business profile',
      }),
    };
  }
};




