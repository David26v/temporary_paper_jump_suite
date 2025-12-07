// src/lib/lulu/print-job-enhanced.js
// Enhanced print job creation with PDF files and print specifications

import getLuluClient from './client.js';

/**
 * Create a print job with PDF URLs
 * @param {Object} session - Stripe checkout session
 * @param {Object} fileUrls - Object containing interior and cover URLs
 * @param {Object} options - Print job options
 * @returns {Promise<Object>} Created print job
 */
export async function createPrintJobWithFileUrls(session, fileUrls, options = {}) {
  const luluClient = getLuluClient();
  
  const {
    shippingLevel = process.env.LULU_SHIPPING_LEVEL || 'MAIL',
    quantity = 1,
    // Pod package ID for: 6x9, B&W, standard, perfect bound, 60# uncoated, matte cover
    podPackageId = process.env.LULU_POD_PACKAGE_ID || '0600X0900BWSTDPB060UW444MXX',
    title = process.env.LULU_BOOK_TITLE || 'Paper Jumpsuit',
  } = options;

  const shippingDetails = session.shipping_details;
  const customerDetails = session.customer_details;

  if (!shippingDetails || !shippingDetails.address) {
    throw new Error('Shipping address is required for print job');
  }

  const shippingAddress = shippingDetails.address;
  const recipientName = shippingDetails.name || customerDetails?.name || 'Customer';
  const customerEmail = customerDetails?.email || session.customer_email;

  // Map country code to ISO format
  let countryCode = shippingAddress.country;
  if (countryCode && countryCode.length === 2) {
    countryCode = countryCode.toUpperCase();
  }

  // Build the print job data in Lulu's expected format
  const printJobData = {
    contact_email: customerEmail,
    external_id: session.id,
    line_items: [
      {
        title: title,
        cover_source_url: fileUrls.cover,
        interior_source_url: fileUrls.interior,
        pod_package_id: podPackageId,
        quantity: quantity,
      },
    ],
    shipping_address: {
      name: recipientName,
      street1: shippingAddress.line1,
      street2: shippingAddress.line2 || '',
      city: shippingAddress.city,
      state_code: shippingAddress.state || '',
      postcode: shippingAddress.postal_code,
      country_code: countryCode,
      phone_number: customerDetails?.phone || '000-000-0000',
      email: customerEmail,
    },
    shipping_option_level: shippingLevel,
  };

  console.log('📖 Creating Lulu print job with data:', JSON.stringify(printJobData, null, 2));

  try {
    const printJob = await luluClient.createPrintJob(printJobData);
    console.log('✅ Lulu print job created successfully:', printJob.id);
    return printJob;
  } catch (error) {
    console.error('❌ Failed to create Lulu print job:', error);
    throw error;
  }
}

/**
 * Create a print job with local PDF files (uploads them first)
 * Note: This requires the files to be accessible via URL, not local file paths
 * @param {Object} session - Stripe checkout session
 * @param {Object} options - Print job options
 * @returns {Promise<Object>} Created print job
 */
export async function createPrintJobWithFiles(session, options = {}) {
  // This function now just calls createPrintJobWithFileUrls
  // since direct file upload is not supported
  const fileUrls = {
    interior: process.env.LULU_INTERIOR_PDF_URL,
    cover: process.env.LULU_COVER_PDF_URL,
  };

  if (!fileUrls.interior || !fileUrls.cover) {
    throw new Error('PDF URLs are required. Set LULU_INTERIOR_PDF_URL and LULU_COVER_PDF_URL environment variables.');
  }

  return createPrintJobWithFileUrls(session, fileUrls, options);
}