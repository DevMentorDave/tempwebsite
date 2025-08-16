// WordPress API utility functions
// const WORDPRESS_API_URL = 'http://devmentordave.local/wp-json/';
const WORDPRESS_API_URL = 'http://3.145.33.102/wp-json/'

// Generic API call function
export async function wordpressApiCall(endpoint: string, options: any = {}) {
  const url = `${WORDPRESS_API_URL}${endpoint}`;
  
  const defaultOptions = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const config = { ...defaultOptions, ...options };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('WordPress API Error:', error);
    throw error;
  }
}