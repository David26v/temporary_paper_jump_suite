# Lulu Print API Setup Guide

This guide explains how to set up the complete Lulu integration for automatic print-on-demand fulfillment.

## Overview

The integration automatically:
1. ✅ Uploads your interior and cover PDFs (or uses pre-uploaded URLs)
2. ✅ Creates print jobs with specified print settings (6x9, 308 pages, B&W, matte cover, perfect bound)
3. ✅ Uses cheapest shipping method (MAIL)
4. ✅ Receives tracking information from Lulu
5. ✅ Emails tracking info to customers automatically

## Step 1: Prepare Your PDF Files

### Interior PDF Requirements:
- Format: Single-page PDF, portrait orientation
- Resolution: 300-600 PPI for images
- Bleed: 0.125 inches on all sides (if full-bleed)
- Fonts: Embedded
- Pages: 308 pages

### Cover PDF Requirements:
- Format: Single-page PDF with front cover, spine, and back cover
- Use Lulu's cover template to calculate spine dimensions
- Safety margin: 0.5 inches for all text/elements

## Step 2: Choose File Upload Method

### Method A: File Paths (On-Demand Upload)

Files are uploaded to Lulu each time an order is placed.

**Setup:**
1. Place your PDF files in a secure location on your server
2. Set environment variables:
   ```env
   LULU_INTERIOR_PDF_PATH=/path/to/interior.pdf
   LULU_COVER_PDF_PATH=/path/to/cover.pdf
   ```
3. Install form-data package:
   ```bash
   npm install form-data
   ```

**Pros:**
- Simple setup
- Files stay on your server
- Easy to update files

**Cons:**
- Uploads on every order (slower)
- Requires form-data package

### Method B: File URLs (Pre-Uploaded)

Files are already uploaded to Lulu or hosted elsewhere.

**Setup:**
1. Upload files to Lulu via their dashboard or API
2. Get the file URLs from Lulu
3. Set environment variables:
   ```env
   LULU_INTERIOR_PDF_URL=https://api.lulu.com/files/your-interior-file-id
   LULU_COVER_PDF_URL=https://api.lulu.com/files/your-cover-file-id
   ```

**Pros:**
- Faster (no upload on each order)
- More efficient for production
- Files already validated by Lulu

**Cons:**
- Requires manual upload first
- Need to update URLs if files change

## Step 3: Configure Print Specifications

The integration uses these hardcoded specifications:

- **Trim Size:** 6x9 inches
- **Page Count:** 308 pages
- **Interior Color:** Black & white
- **Paper Type:** 60# uncoated
- **Cover Finish:** Matte
- **Binding:** Perfect bound

To change these, edit `src/lib/lulu/print-job-enhanced.js`.

## Step 4: Set Up Lulu Webhook

To receive tracking information automatically:

1. **Get Webhook URL:**
   - Production: `https://yourdomain.com/api/webhook/lulu`
   - Development: Use ngrok: `https://your-ngrok-url.ngrok.io/api/webhook/lulu`

2. **Configure in Lulu Dashboard:**
   - Go to Lulu Developer Portal
   - Navigate to Webhooks section
   - Add webhook endpoint
   - Select events: `print_job.shipped`, `print_job.status_changed`

3. **Verify Webhook:**
   - Lulu will send a test event
   - Check your server logs for confirmation

## Step 5: Test the Integration

1. **Test File Upload:**
   ```bash
   npm run test:lulu
   ```

2. **Test Full Flow:**
   - Place a test order via Stripe Checkout
   - Check server logs for print job creation
   - Verify print job appears in Lulu dashboard
   - Wait for shipping (or simulate in sandbox)
   - Verify tracking email is sent

## Step 6: Production Checklist

- [ ] Switch to production Lulu API: `LULU_API_BASE_URL=https://api.lulu.com`
- [ ] Upload production PDF files to Lulu
- [ ] Set production file URLs or paths
- [ ] Configure production webhook endpoint
- [ ] Test with real order
- [ ] Verify tracking emails work
- [ ] Set up monitoring/alerts

## Troubleshooting

### "File upload failed"
- Check file paths are correct and accessible
- Verify form-data package is installed
- Check file size limits (Lulu may have limits)
- Ensure files are valid PDFs

### "Print job creation failed"
- Verify PDF files meet Lulu specifications
- Check print specifications are valid
- Ensure shipping address is complete
- Review Lulu API error message

### "Tracking email not sent"
- Verify Lulu webhook is configured
- Check webhook endpoint is accessible
- Review server logs for webhook events
- Ensure customer email is in shipping address

## API Reference

### Print Job Creation
- File: `src/lib/lulu/print-job-enhanced.js`
- Functions:
  - `createPrintJobWithFiles()` - Uploads files and creates job
  - `createPrintJobWithFileUrls()` - Uses pre-uploaded file URLs

### Webhook Handler
- File: `src/app/api/webhook/lulu/route.js`
- Handles: `print_job.shipped`, `print_job.status_changed`
- Sends: Tracking email to customer

### Email Templates
- Order Confirmation: `src/lib/emails/customer-confirmation.js`
- Tracking Email: `src/lib/emails/tracking.js`

## Support

- **Lulu API Docs:** https://developers.lulu.com
- **Lulu Support:** https://help.api.lulu.com
- **File Specifications:** Check Lulu's Getting Started Guide

