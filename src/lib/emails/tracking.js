// src/lib/emails/tracking.js
export function getTrackingEmail(customerName, trackingNumber, carrier, orderId, siteUrl) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Georgia, serif; background-color: #0d0d0d; color: #e8e6e1;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #0d0d0d;">
    
    <!-- Header -->
    <div style="text-align: center; padding: 40px 20px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
      <img src="${siteUrl}/book-cover.png" alt="Paper Jumpsuit" style="width: 150px; height: auto; margin-bottom: 20px; border: 1px solid rgba(255, 255, 255, 0.1); box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.8); display: block; margin-left: auto; margin-right: auto;">
      <h1 style="font-size: 32px; font-weight: normal; color: #ffffff; margin: 0 0 10px 0; letter-spacing: -0.03em;">Paper Jumpsuit</h1>
      <p style="font-size: 16px; color: #a0a0a0; font-style: italic; margin: 0;">Your Book Has Shipped!</p>
    </div>

    <!-- Content -->
    <div style="padding: 40px 20px;">
      <h2 style="font-size: 24px; color: #ffffff; margin: 0 0 20px 0;">Great news, ${customerName}!</h2>
      
      <p style="font-size: 16px; line-height: 1.8; color: #c5c3be; margin: 0 0 30px 0;">
        Your copy of <em>Paper Jumpsuit</em> has been printed and shipped! 
        It's on its way to you now.
      </p>

      <!-- Tracking Info Box -->
      <div style="background-color: #111; border: 1px solid rgba(255, 255, 255, 0.1); padding: 20px; margin: 30px 0;">
        <h3 style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.3em; color: #666; margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">Tracking Information</h3>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="color: #888; padding: 4px 0; width: 120px;">Order ID:</td>
            <td style="color: #e8e6e1; padding: 4px 0;">${orderId}</td>
          </tr>
          <tr>
            <td style="color: #888; padding: 4px 0;">Tracking Number:</td>
            <td style="color: #e8e6e1; padding: 4px 0; font-weight: 500;">${trackingNumber}</td>
          </tr>
          ${carrier ? `
          <tr>
            <td style="color: #888; padding: 4px 0;">Carrier:</td>
            <td style="color: #e8e6e1; padding: 4px 0;">${carrier}</td>
          </tr>
          ` : ''}
        </table>
      </div>

      <!-- Shipping Timeline -->
      <div style="background-color: #111; border: 1px solid rgba(255, 255, 255, 0.1); padding: 20px; margin: 30px 0;">
        <h3 style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.3em; color: #666; margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">What to Expect</h3>
        
        <table style="width: 100%;">
          <tr>
            <td style="color: #555; padding: 5px 0; width: 20px; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">—</td>
            <td style="color: #b5b3ae; padding: 5px 0;">Your book was printed within 24 hours of order</td>
          </tr>
          <tr>
            <td style="color: #555; padding: 5px 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">—</td>
            <td style="color: #b5b3ae; padding: 5px 0;">Delivery typically takes 3-5 business days</td>
          </tr>
          <tr>
            <td style="color: #555; padding: 5px 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">—</td>
            <td style="color: #b5b3ae; padding: 5px 0;">Use the tracking number above to monitor your shipment</td>
          </tr>
        </table>
      </div>

      <p style="font-size: 16px; line-height: 1.8; color: #c5c3be; margin: 30px 0 0 0;">
        Thank you for your order. We hope <em>Paper Jumpsuit</em> provides valuable insights 
        into the federal justice system.
      </p>
    </div>

    <!-- Footer -->
    <div style="text-align: center; padding: 40px 20px; border-top: 1px solid rgba(255, 255, 255, 0.1);">
      <img src="${siteUrl}/author.avif" alt="Michael F. Schulze" style="width: 60px; height: 60px; border-radius: 50%; margin-bottom: 15px; opacity: 0.8; filter: grayscale(100%); display: block; margin-left: auto; margin-right: auto;">
      <p style="font-size: 14px; color: #ffffff; margin: 0 0 5px 0;">Michael F. Schulze</p>
      <p style="font-size: 13px; color: #888; font-style: italic; margin: 20px 0 0 0;">Real defendants. Real rulings. Real consequences.</p>
    </div>
  </div>
</body>
</html>
  `;
}

