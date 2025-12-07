// src/lib/lulu/client.js
// Lulu Print API Client

class LuluClient {
  constructor() {
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Get configuration from environment variables
   * This is called at runtime to ensure env vars are available
   */
  getConfig() {
    const config = {
      clientId: process.env.LULU_CLIENT_ID,
      clientSecret: process.env.LULU_CLIENT_SECRET,
      baseUrl: process.env.LULU_API_BASE_URL || 'https://api.sandbox.lulu.com',
    };

    // Debug logging (remove in production if needed)
    if (!config.clientId || !config.clientSecret) {
      console.error('🔧 Lulu Config Check:', {
        clientId: config.clientId ? '✅ Set' : '❌ Missing',
        clientSecret: config.clientSecret ? '✅ Set' : '❌ Missing',
        baseUrl: config.baseUrl,
        allEnvKeys: Object.keys(process.env).filter(k => k.startsWith('LULU_'))
      });
    }

    return config;
  }

  /**
   * Get OAuth access token using client credentials
   */
  async getAccessToken() {
    // Return cached token if still valid
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    const config = this.getConfig();

    if (!config.clientId || !config.clientSecret) {
      throw new Error('Lulu API credentials are not configured. Set LULU_CLIENT_ID and LULU_CLIENT_SECRET environment variables.');
    }

    try {
      const tokenUrl = `${config.baseUrl}/auth/realms/glasstree/protocol/openid-connect/token`;
      
      // Create Basic Auth header (Base64 encoded client_id:client_secret)
      const credentials = Buffer.from(`${config.clientId}:${config.clientSecret}`).toString('base64');

      const response = await fetch(tokenUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${credentials}`,
        },
        body: 'grant_type=client_credentials',
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Lulu token request failed: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      this.accessToken = data.access_token;
      // Set expiry to 5 minutes before actual expiry for safety
      this.tokenExpiry = Date.now() + (data.expires_in - 300) * 1000;

      return this.accessToken;
    } catch (error) {
      console.error('Error getting Lulu access token:', error);
      throw error;
    }
  }

  /**
   * Make authenticated API request
   */
  async request(endpoint, options = {}) {
    const token = await this.getAccessToken();
    const config = this.getConfig();
    const url = `${config.baseUrl}${endpoint}`;

    // Don't set Content-Type if it's FormData (for file uploads)
    const headers = {
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    };

    // Only set Content-Type if not FormData and not already set
    if (!(options.body instanceof FormData) && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Lulu API error: ${response.status} ${errorText}`);
    }

    return response.json();
  }

  /**
   * Create a print job
   * @param {Object} printJobData - Print job data
   * @param {string} printJobData.lineItems - Array of line items
   * @param {Object} printJobData.shippingAddress - Shipping address
   * @param {string} printJobData.shippingAddress.name - Recipient name
   * @param {string} printJobData.shippingAddress.street1 - Street address line 1
   * @param {string} printJobData.shippingAddress.street2 - Street address line 2 (optional)
   * @param {string} printJobData.shippingAddress.city - City
   * @param {string} printJobData.shippingAddress.state - State/Province code
   * @param {string} printJobData.shippingAddress.postalCode - Postal/ZIP code
   * @param {string} printJobData.shippingAddress.countryCode - ISO country code (e.g., 'US')
   * @param {string} printJobData.shippingAddress.phone - Phone number (optional)
   * @param {string} printJobData.shippingAddress.email - Email address
   * @param {string} printJobData.shippingLevel - Shipping level (e.g., 'MAIL', 'GROUND', 'EXPRESS')
   * @param {string} printJobData.externalId - External order ID (e.g., Stripe session ID)
   * @returns {Promise<Object>} Print job response
   */
  async createPrintJob(printJobData) {
    try {
      const response = await this.request('/print-jobs/', {
        method: 'POST',
        body: JSON.stringify(printJobData),
      });

      return response;
    } catch (error) {
      console.error('Error creating Lulu print job:', error);
      throw error;
    }
  }

  /**
   * Get print job status
   * @param {string} printJobId - Print job ID
   * @returns {Promise<Object>} Print job status
   */
  async getPrintJobStatus(printJobId) {
    try {
      const response = await this.request(`/print-jobs/${printJobId}/`);
      return response;
    } catch (error) {
      console.error('Error getting Lulu print job status:', error);
      throw error;
    }
  }

  /**
   * Get shipping options for a print job
   * @param {Object} shippingRequest - Shipping request data
   * @returns {Promise<Object>} Shipping options
   */
  async getShippingOptions(shippingRequest) {
    try {
      const response = await this.request('/shipping-options/', {
        method: 'POST',
        body: JSON.stringify(shippingRequest),
      });
      return response;
    } catch (error) {
      console.error('Error getting Lulu shipping options:', error);
      throw error;
    }
  }

  /**
   * Upload a file to Lulu
   * Note: This requires form-data package. Install with: npm install form-data
   * Alternatively, use file URLs directly if files are already hosted.
   * @param {Buffer|string} fileData - File data (Buffer or file path)
   * @param {string} fileName - Name of the file
   * @param {string} fileType - Type of file ('INTERIOR' or 'COVER')
   * @returns {Promise<Object>} Upload response with file URL
   */
  async uploadFile(fileData, fileName, fileType = 'INTERIOR') {
    try {
      const token = await this.getAccessToken();
      const config = this.getConfig();
      const url = `${config.baseUrl}/files/`;

      // Dynamic import for form-data (install with: npm install form-data)
      let FormData;
      try {
        FormData = (await import('form-data')).default;
      } catch (e) {
        throw new Error('form-data package required. Install with: npm install form-data');
      }

      // If fileData is a path, read it as buffer
      let buffer;
      if (typeof fileData === 'string') {
        const fs = await import('fs');
        buffer = fs.readFileSync(fileData);
      } else {
        buffer = fileData;
      }

      const formData = new FormData();
      formData.append('file', buffer, {
        filename: fileName,
        contentType: 'application/pdf',
      });
      formData.append('type', fileType);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          ...formData.getHeaders(),
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Lulu file upload error: ${response.status} ${errorText}`);
      }

      return response.json();
    } catch (error) {
      console.error('Error uploading file to Lulu:', error);
      throw error;
    }
  }

  /**
   * Create a print job with file uploads
   * @param {Object} printJobData - Print job data with file URLs or file data
   * @returns {Promise<Object>} Print job response
   */
  async createPrintJobWithFiles(printJobData) {
    try {
      const response = await this.request('/print-jobs/', {
        method: 'POST',
        body: JSON.stringify(printJobData),
      });

      return response;
    } catch (error) {
      console.error('Error creating Lulu print job with files:', error);
      throw error;
    }
  }
}

// Create and export singleton instance
let instance = null;

export default function getLuluClient() {
  if (!instance) {
    instance = new LuluClient();
  }
  return instance;
}

// Also export the instance directly for backwards compatibility
export const luluClient = new LuluClient();