# Production Readiness Checklist

## Current Status: **DEVELOPMENT READY** ⚠️

The code is production-ready, but you need to configure production environment variables and complete setup steps.

---

## 🔴 Critical: Before Going Live

### 1. Environment Variables (Production)

Update `.env.local` (or production environment variables):

```env
# ✅ PRODUCTION VALUES
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Stripe Production Keys
STRIPE_SECRET_KEY=sk_live_...  # ⚠️ Change from sk_test_
STRIPE_PRICE_ID=price_...      # ⚠️ Use production price
STRIPE_WEBHOOK_SECRET=whsec_... # ⚠️ Production webhook secret

# Resend (same for dev/prod)
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=noreply@yourdomain.com

# Lulu Production API
LULU_CLIENT_KEY=your_production_client_key
LULU_CLIENT_SECRET=your_production_client_secret
LULU_API_BASE_URL=https://api.lulu.com  # ⚠️ Change from sandbox
LULU_PRODUCT_SKU=your_production_sku     # ⚠️ Production product SKU
LULU_SHIPPING_LEVEL=MAIL
```

### 2. Lulu Production Setup

- [ ] **Create Production Account**
  - Sign up at https://developers.lulu.com
  - Get production API credentials (different from sandbox)

- [ ] **Upload Book Files**
  - Upload interior PDF (print-ready)
  - Upload cover PDF (print-ready)
  - Verify files meet Lulu specifications

- [ ] **Get Product SKU**
  - Use Lulu Price Calculator: https://developers.lulu.com/price-calculator
  - Generate Pod Package ID (27-character SKU)
  - Set as `LULU_PRODUCT_SKU`

- [ ] **Test Production API**
  - Create test print job in production
  - Verify it appears in Lulu dashboard
  - Cancel test job (don't ship it)

### 3. Stripe Production Setup

- [ ] **Activate Stripe Account**
  - Complete business verification
  - Add bank account for payouts

- [ ] **Create Production Product**
  - Create product in Stripe Dashboard
  - Set correct price ($24.99 or your price)
  - Copy Price ID to `STRIPE_PRICE_ID`

- [ ] **Set Up Webhook**
  - Go to Stripe Dashboard → Webhooks
  - Add endpoint: `https://yourdomain.com/api/webhook/stripe`
  - Select event: `checkout.session.completed`
  - Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

- [ ] **Test Production Checkout**
  - Use real card (small amount)
  - Verify payment processes
  - Verify webhook fires

### 4. Email Configuration

- [ ] **Verify Domain in Resend**
  - Add your domain in Resend dashboard
  - Set up SPF record
  - Set up DKIM record
  - Verify domain verification

- [ ] **Test Email Delivery**
  - Send test email
  - Check spam folder
  - Verify email formatting

### 5. Deployment

- [ ] **Build Production Bundle**
  ```bash
  npm run build
  npm start
  ```

- [ ] **Deploy to Hosting**
  - Vercel (recommended for Next.js)
  - Netlify
  - AWS/Google Cloud/Azure
  - Other Node.js hosting

- [ ] **Set Environment Variables**
  - Add all production env vars to hosting platform
  - Never commit `.env.local` to git

- [ ] **Verify Deployment**
  - Check site loads correctly
  - Test checkout flow
  - Verify webhook endpoint accessible

### 6. Testing in Production

- [ ] **End-to-End Test**
  - Place test order with real card
  - Verify Stripe payment succeeds
  - Check webhook logs
  - Verify Lulu print job created
  - Verify email sent

- [ ] **Error Handling Test**
  - Test with invalid card (should fail gracefully)
  - Test webhook without signature (should reject)
  - Test with missing shipping address

### 7. Monitoring & Alerts

- [ ] **Set Up Error Logging**
  - Use service like Sentry, LogRocket, or similar
  - Monitor failed print jobs
  - Track webhook failures

- [ ] **Set Up Alerts**
  - Alert on failed print jobs
  - Alert on webhook failures
  - Alert on payment failures

- [ ] **Monitor Key Metrics**
  - Order completion rate
  - Print job success rate
  - Email delivery rate
  - Average order value

### 8. Security

- [ ] **Environment Variables**
  - Never expose API keys in code
  - Use secure environment variable storage
  - Rotate keys periodically

- [ ] **Webhook Security**
  - Verify webhook signature (already implemented)
  - Use HTTPS only
  - Monitor for suspicious activity

- [ ] **API Security**
  - Lulu API uses OAuth (secure)
  - Stripe API uses secret keys (secure)
  - All API calls use HTTPS

### 9. Legal & Compliance

- [ ] **Privacy Policy**
  - Add privacy policy page
  - Link from checkout/footer

- [ ] **Terms of Service**
  - Add terms of service
  - Include refund policy

- [ ] **GDPR Compliance** (if applicable)
  - Cookie consent
  - Data processing agreement

### 10. Performance

- [ ] **Optimize Images**
  - Compress book cover image
  - Use Next.js Image optimization

- [ ] **Test Load Times**
  - Use Lighthouse
  - Target: < 3s load time

- [ ] **CDN Setup**
  - Use Vercel Edge Network (automatic)
  - Or configure CDN for static assets

---

## 🟡 Recommended Enhancements

### Database for Order Tracking
- [ ] Add database (PostgreSQL, MongoDB, etc.)
- [ ] Store order details
- [ ] Track print job status
- [ ] Enable order history

### Retry Logic
- [ ] Add retry mechanism for failed print jobs
- [ ] Queue failed jobs for retry
- [ ] Alert admin on persistent failures

### Admin Dashboard
- [ ] Create admin panel
- [ ] View orders
- [ ] Track print job status
- [ ] Manual retry failed jobs

### Customer Portal
- [ ] Order tracking page
- [ ] Order history
- [ ] Download receipts

---

## ✅ Production Ready When:

- [x] Code is written and tested
- [ ] All environment variables configured for production
- [ ] Lulu production account set up
- [ ] Stripe production account activated
- [ ] Webhook configured and tested
- [ ] Email domain verified
- [ ] End-to-end test successful
- [ ] Monitoring set up
- [ ] Security measures in place

---

## 🚀 Quick Production Launch Steps

1. **Get Production Credentials**
   - Lulu production API keys
   - Stripe production keys
   - Production product SKU

2. **Update Environment Variables**
   - Change all `_test_` to `_live_`
   - Change sandbox URLs to production
   - Update site URL

3. **Deploy**
   - Build: `npm run build`
   - Deploy to hosting
   - Set environment variables

4. **Test**
   - Place test order
   - Verify print job created
   - Verify email sent

5. **Monitor**
   - Watch logs for first few orders
   - Verify everything works
   - Set up alerts

---

## 📞 Support Resources

- **Stripe Support:** https://support.stripe.com
- **Lulu Support:** https://help.api.lulu.com
- **Resend Support:** https://resend.com/support
- **Next.js Docs:** https://nextjs.org/docs

---

**Status:** Ready for production after completing checklist above ✅

