# Paper Jumpsuit Website

A clean, minimal landing page for the book "Paper Jumpsuit" by Michael F. Schulze.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file (see Environment Variables section below)

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Testing & Production

- **[Testing Guide](./TESTING.md)** - Complete guide for testing the application
- **[Production Checklist](./PRODUCTION_CHECKLIST.md)** - Step-by-step production readiness checklist

**Current Status:** ✅ **DEVELOPMENT READY** - Configured for testing with sandbox APIs

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Resend Email Configuration
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=noreply@yourdomain.com

# Lulu Print API Configuration
LULU_CLIENT_KEY=ff2728ee-2d40-46b8-aab8-f3b41e452fb7
LULU_CLIENT_SECRET=IMVC4h3AEvLVfJb5QyZa6A6Wt204DFFK
LULU_API_BASE_URL=https://api.sandbox.lulu.com
LULU_SHIPPING_LEVEL=MAIL

# Lulu PDF Files Configuration (choose one method)
# Option 1: File paths (files uploaded on-demand)
LULU_INTERIOR_PDF_PATH=/path/to/interior.pdf
LULU_COVER_PDF_PATH=/path/to/cover.pdf

# Option 2: File URLs (if files are already hosted/uploaded)
# LULU_INTERIOR_PDF_URL=https://yourdomain.com/files/interior.pdf
# LULU_COVER_PDF_URL=https://yourdomain.com/files/cover.pdf
```

### Lulu API Setup

1. **Get Your API Credentials:**
   - Sign up at [Lulu Developer Portal](https://developers.lulu.com)
   - Get your Client Key and Client Secret from the API Keys section
   - Use sandbox environment for testing: `https://api.sandbox.lulu.com`
   - Use production environment for live: `https://api.lulu.com`

2. **Configure PDF Files:**
   - **Option A - File Paths:** Set `LULU_INTERIOR_PDF_PATH` and `LULU_COVER_PDF_PATH` to local file paths
     - Files will be uploaded to Lulu automatically when orders are placed
     - Requires `form-data` package: `npm install form-data`
   - **Option B - File URLs:** Set `LULU_INTERIOR_PDF_URL` and `LULU_COVER_PDF_URL` to publicly accessible URLs
     - Files must already be uploaded to Lulu or hosted elsewhere
     - More efficient for production (no upload on each order)

3. **Print Specifications:**
   - The integration automatically uses these settings:
     - Size: 6x9 inches
     - Pages: 308
     - Interior: Black & white
     - Paper: 60# uncoated
     - Cover: Matte finish
     - Binding: Perfect bound
   - These are hardcoded in the print job creation

4. **Shipping Levels:**
   - `MAIL` - Standard mail (slowest, cheapest) - **Default**
   - `GROUND` - Ground shipping
   - `EXPRESS` - Express shipping (fastest, most expensive)

## Before Going Live

1. **Configure Stripe:**
   - Set up your Stripe account and get your secret key
   - Create a product and price in Stripe Dashboard
   - Set up webhook endpoint: `https://yourdomain.com/api/webhook/stripe`
   - Copy the webhook secret to `STRIPE_WEBHOOK_SECRET`

2. **Configure Lulu:**
   - Switch `LULU_API_BASE_URL` to production: `https://api.lulu.com`
   - Ensure your book files are uploaded and approved in Lulu
   - Get your production product SKU from Lulu

3. **Images:**
   The following images are in the `/public` folder:
   - `book-cover.png` - Your book's front cover
   - `author.avif` - Author headshot

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 15 (App Router)
- Tailwind CSS
- Stripe - Payment processing
- Lulu Print API - Print-on-demand fulfillment
- Resend - Email delivery
- Crimson Pro font (serif)
- Inter font (sans-serif backup)

## Structure

```
paperjumpsuit/
├── public/
│   ├── book-cover.png
│   └── author.avif
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/
│   │   │   │   └── route.js
│   │   │   └── webhook/
│   │   │       └── stripe/
│   │   │           └── route.js
│   │   ├── cancelled/
│   │   │   └── page.js
│   │   ├── success/
│   │   │   └── page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   └── Footer.js
│   └── lib/
│       ├── lulu/
│       │   ├── client.js
│       │   └── print-job.js
│       └── emails/
│           └── customer-confirmation.js
├── package.json
├── tailwind.config.js
└── next.config.mjs
```

## How It Works

1. **Customer Flow:**
   - Customer clicks "Buy the Book" on the homepage
   - Stripe Checkout collects payment and shipping information
   - Customer is redirected to success page after payment

2. **Order Fulfillment:**
   - Stripe webhook receives `checkout.session.completed` event
   - System automatically uploads PDFs (if using file paths) or uses file URLs
   - Creates Lulu print job with customer's shipping address and print specifications
   - Customer receives confirmation email with order details
   - Lulu prints and ships the book directly to the customer
   - When Lulu provides tracking, webhook sends tracking email to customer

3. **Lulu Integration:**
   - Uses OAuth 2.0 client credentials flow for authentication
   - Automatically creates print jobs with PDF files when orders are paid
   - Includes print specifications (6x9, 308 pages, B&W interior, matte cover, perfect bound)
   - Uses cheapest shipping method (MAIL) by default
   - Handles token refresh automatically
   - Receives tracking updates via Lulu webhook
   - Automatically emails tracking information to customers

4. **Tracking:**
   - Lulu webhook endpoint: `/api/webhook/lulu`
   - Configure in Lulu dashboard to receive print job status updates
   - When print job ships, customer automatically receives tracking email
