// scripts/test-lulu-connection.js
// Simple script to test Lulu API connection
// Run with: npm run test:lulu

const { readFileSync } = require('fs');
const { join } = require('path');

// Load environment variables from .env.local
const envPath = join(process.cwd(), '.env.local');
try {
  const envFile = readFileSync(envPath, 'utf8');
  envFile.split('\n').forEach(line => {
    const trimmedLine = line.trim();
    if (trimmedLine && !trimmedLine.startsWith('#')) {
      const [key, ...valueParts] = trimmedLine.split('=');
      if (key && valueParts.length > 0) {
        const value = valueParts.join('=').trim().replace(/^["']|["']$/g, '');
        if (!process.env[key.trim()]) {
          process.env[key.trim()] = value;
        }
      }
    }
  });
} catch (error) {
  console.log('⚠️  .env.local not found. Make sure environment variables are set.');
}

async function testLuluConnection() {
  console.log('🧪 Testing Lulu API Connection...\n');

  // Check environment variables
  const clientKey = process.env.LULU_CLIENT_KEY;
  const clientSecret = process.env.LULU_CLIENT_SECRET;
  const apiBaseUrl = process.env.LULU_API_BASE_URL || 'https://api.sandbox.lulu.com';

  console.log('📋 Configuration:');
  console.log(`   API Base URL: ${apiBaseUrl}`);
  console.log(`   Client Key: ${clientKey ? clientKey.substring(0, 8) + '...' : '❌ NOT SET'}`);
  console.log(`   Client Secret: ${clientSecret ? '***' + clientSecret.substring(clientSecret.length - 4) : '❌ NOT SET'}`);
  console.log('');

  if (!clientKey || !clientSecret) {
    console.error('❌ Error: LULU_CLIENT_KEY and LULU_CLIENT_SECRET must be set in .env.local');
    process.exit(1);
  }

  // Test authentication
  try {
    console.log('🔐 Testing authentication...');
    const tokenUrl = `${apiBaseUrl}/auth/realms/glasstree/protocol/openid-connect/token`;
    const credentials = Buffer.from(`${clientKey}:${clientSecret}`).toString('base64');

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
      console.error(`❌ Authentication failed: ${response.status}`);
      console.error(`   ${errorText}`);
      process.exit(1);
    }

    const data = await response.json();
    console.log('✅ Authentication successful!');
    console.log(`   Token expires in: ${data.expires_in} seconds`);
    console.log(`   Token type: ${data.token_type}`);
    console.log('');

    // Test API endpoint (if token is valid)
    console.log('🌐 Testing API endpoint...');
    const testResponse = await fetch(`${apiBaseUrl}/print-jobs/`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${data.access_token}`,
        'Content-Type': 'application/json',
      },
    });

    if (testResponse.ok || testResponse.status === 404) {
      console.log('✅ API endpoint accessible');
      console.log(`   Status: ${testResponse.status}`);
    } else {
      console.log(`⚠️  API endpoint returned: ${testResponse.status}`);
      const errorText = await testResponse.text();
      console.log(`   Response: ${errorText.substring(0, 200)}`);
    }

    console.log('');
    console.log('✅ Lulu API connection test completed successfully!');
    console.log('');
    console.log('📝 Next steps:');
    console.log('   1. Make sure LULU_PRODUCT_SKU is set in .env.local');
    console.log('   2. Test a full order flow with Stripe checkout');
    console.log('   3. Check webhook logs for print job creation');

  } catch (error) {
    console.error('❌ Connection test failed:');
    console.error(`   ${error.message}`);
    console.error('');
    console.error('💡 Troubleshooting:');
    console.error('   - Check your internet connection');
    console.error('   - Verify API credentials are correct');
    console.error('   - Ensure you\'re using the correct API base URL (sandbox vs production)');
    process.exit(1);
  }
}

testLuluConnection();
