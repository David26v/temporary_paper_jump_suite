# Testing Guide

## Current Status: **DEVELOPMENT READY** ✅

The project is configured for **development/testing** by default. It uses:
- Lulu Sandbox API (`https://api.sandbox.lulu.com`)
- Stripe Test Mode (keys starting with `sk_test_`)
- Development environment variables

---

## Quick Start Testing

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Site URL (use localhost for testing)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Stripe Test Mode Keys (get from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_your_test_secret_key
STRIPE_PRICE_ID=price_your_test_price_id
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Resend Email (get from https://resend.com/api-keys)
RESEND_API_KEY=re_your_resend_api_key
RESEND_FROM_EMAIL=noreply@yourdomain.com

# Lulu Sandbox API (for testing - no real orders)
LULU_CLIENT_KEY=ff2728ee-2d40-46b8-aab8-f3b41e452fb7
LULU_CLIENT_SECRET=IMVC4h3AEvLVfJb5QyZa6A6Wt204DFFK
LULU_API_BASE_URL=https://api.sandbox.lulu.com
LULU_PRODUCT_SKU=your-test-product-sku-here
LULU_SHIPPING_LEVEL=MAIL
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Open in Browser
Navigate to: http://localhost:3000

---

## Testing Checklist

### ✅ Basic Functionality Tests

#### 1. **Homepage Loads**
- [ ] Visit http://localhost:3000
- [ ] Verify book cover image displays
- [ ] Verify "Buy the Book" button is visible
- [ ] Check responsive design on mobile/tablet

#### 2. **Stripe Checkout Flow**
- [ ] Click "Buy the Book" button
- [ ] Verify Stripe checkout page loads
- [ ] Use Stripe test card: `4242 4242 4242 4242`
- [ ] Enter any future expiry date (e.g., 12/34)
- [ ] Enter any 3-digit CVC
- [ ] Enter test shipping address
- [ ] Complete payment
- [ ] Verify redirect to `/success` page

#### 3. **Webhook Testing (Local)**

**Option A: Using Stripe CLI (Recommended)**
```bash
# Install Stripe CLI: https://stripe.com/docs/stripe-cli
stripe listen --forward-to localhost:3000/api/webhook/stripe

# In another terminal, trigger a test event:
stripe trigger checkout.session.completed
```

**Option B: Using ngrok (For Real Webhooks)**
```bash
# Install ngrok: https://ngrok.com
ngrok http 3000

# Copy the ngrok URL (e.g., https://abc123.ngrok.io)
# Add webhook endpoint in Stripe Dashboard:
# https://abc123.ngrok.io/api/webhook/stripe
```

#### 4. **Lulu Integration Test**

**Test Print Job Creation:**
1. Complete a test checkout
2. Check server logs for:
   ```
   Lulu print job created successfully: [job-id]
   ```
3. If error occurs, check:
   ```
   Failed to create Lulu print job: [error details]
   ```

**Verify Lulu API Connection:**
```bash
# Test Lulu authentication (check server logs when webhook fires)
# Should see successful token retrieval
```

#### 5. **Email Confirmation Test**
- [ ] Complete a test order
- [ ] Check email inbox (or Resend dashboard)
- [ ] Verify order confirmation email received
- [ ] Verify email contains correct order details

---

## Manual API Testing

### Test Lulu API Connection

Use the provided test script:

```bash
npm run test:lulu
```

This will:
- ✅ Check environment variables are set
- ✅ Test Lulu API authentication
- ✅ Verify API endpoint accessibility
- ✅ Provide troubleshooting tips if errors occur

**Expected Output:**
```
🧪 Testing Lulu API Connection...
📋 Configuration:
   API Base URL: https://api.sandbox.lulu.com
   Client Key: ff2728ee...
   Client Secret: ***DFFK
🔐 Testing authentication...
✅ Authentication successful!
   Token expires in: 3600 seconds
   Token type: Bearer
🌐 Testing API endpoint...
✅ API endpoint accessible
   Status: 200
✅ Lulu API connection test completed successfully!
```

---

## Testing with Stripe Test Cards

Use these test cards in Stripe Checkout:

| Card Number | Description |
|------------|-------------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 0002` | Card declined |
| `4000 0000 0000 9995` | Insufficient funds |

**Test 3D Secure:**
- `4000 0025 0000 3155` - Requires authentication

---

## Common Issues & Solutions

### Issue: "Lulu API credentials are not configured"
**Solution:** Check that `LULU_CLIENT_KEY` and `LULU_CLIENT_SECRET` are set in `.env.local`

### Issue: "Webhook signature verification failed"
**Solution:** 
- Ensure `STRIPE_WEBHOOK_SECRET` matches your webhook endpoint secret
- If using Stripe CLI, use the secret it provides

### Issue: "Failed to create Lulu print job"
**Possible Causes:**
- Invalid product SKU
- Missing shipping address
- Lulu API credentials incorrect
- Sandbox account not properly set up

**Solution:** Check server logs for detailed error message

### Issue: Email not sending
**Solution:**
- Verify `RESEND_API_KEY` is correct
- Check Resend dashboard for delivery status
- Verify `RESEND_FROM_EMAIL` domain is verified in Resend

---

## Production Readiness Checklist

Before going live, complete these steps:

### Environment Configuration
- [ ] Switch `LULU_API_BASE_URL` to `https://api.lulu.com`
- [ ] Use production Stripe keys (`sk_live_...`)
- [ ] Update `NEXT_PUBLIC_SITE_URL` to your production domain
- [ ] Verify all environment variables are set

### Lulu Setup
- [ ] Upload book files to Lulu (interior PDF + cover PDF)
- [ ] Get production product SKU from Lulu
- [ ] Test print job creation in Lulu dashboard
- [ ] Verify shipping options are configured

### Stripe Setup
- [ ] Create production Stripe account
- [ ] Set up production webhook endpoint
- [ ] Configure webhook events: `checkout.session.completed`
- [ ] Test webhook with production endpoint

### Email Setup
- [ ] Verify domain in Resend
- [ ] Test email delivery
- [ ] Set up SPF/DKIM records

### Testing
- [ ] Complete end-to-end test order
- [ ] Verify print job created in Lulu
- [ ] Verify email sent to customer
- [ ] Test error handling (simulate failures)

### Monitoring
- [ ] Set up error logging/monitoring
- [ ] Set up alerts for failed print jobs
- [ ] Monitor webhook delivery
- [ ] Track order fulfillment rate

---

## Next Steps

1. **Complete Development Testing** - Test all features locally
2. **Deploy to Staging** - Test in production-like environment
3. **Production Deployment** - Deploy with production credentials
4. **Monitor** - Watch for errors and optimize

---

## Need Help?

- **Stripe Docs:** https://stripe.com/docs
- **Lulu API Docs:** https://developers.lulu.com
- **Resend Docs:** https://resend.com/docs
- **Next.js Docs:** https://nextjs.org/docs

