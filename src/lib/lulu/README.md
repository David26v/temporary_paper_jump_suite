# Lulu Print API Integration

This directory contains the Lulu Print API integration for automatic print-on-demand fulfillment.

## Files

- **`client.js`** - Lulu API client with OAuth authentication and API methods
- **`print-job.js`** - Helper functions for creating print jobs from Stripe orders

## Usage

The integration is automatically triggered when a Stripe checkout session is completed. The webhook handler (`src/app/api/webhook/stripe/route.js`) calls `createPrintJobFromStripeSession()` to create a print job.

## Manual Usage

If you need to create a print job manually:

```javascript
import { createPrintJobFromStripeSession } from '@/lib/lulu/print-job';

const printJob = await createPrintJobFromStripeSession(stripeSession, {
  productSku: 'your-product-sku',
  shippingLevel: 'MAIL',
  quantity: 1,
});
```

## API Methods

### `luluClient.getAccessToken()`
Gets an OAuth access token (automatically cached and refreshed).

### `luluClient.createPrintJob(printJobData)`
Creates a new print job.

### `luluClient.getPrintJobStatus(printJobId)`
Gets the status of a print job.

### `luluClient.getShippingOptions(shippingRequest)`
Gets available shipping options for a print job.

## Error Handling

The integration includes error handling that:
- Logs errors without failing the webhook
- Allows email confirmation to still be sent even if print job creation fails
- Provides detailed error messages for debugging

## Environment Variables

Required environment variables:
- `LULU_CLIENT_KEY` - Your Lulu API client key
- `LULU_CLIENT_SECRET` - Your Lulu API client secret
- `LULU_API_BASE_URL` - API base URL (sandbox or production)
- `LULU_PRODUCT_SKU` - Your product's Pod Package ID (SKU)
- `LULU_SHIPPING_LEVEL` - Shipping level (MAIL, GROUND, EXPRESS)

## Testing

1. Use sandbox environment: `LULU_API_BASE_URL=https://api.sandbox.lulu.com`
2. Test with a Stripe test payment
3. Check logs for print job creation status
4. Verify print job in Lulu dashboard

## Production Checklist

- [ ] Switch to production API: `LULU_API_BASE_URL=https://api.lulu.com`
- [ ] Verify product SKU is correct
- [ ] Test with a real order
- [ ] Set up monitoring/alerts for failed print jobs
- [ ] Consider adding retry logic for failed jobs

