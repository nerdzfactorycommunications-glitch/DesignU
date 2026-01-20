/**
 * Google Apps Script for Tech School Form Submission
 * 
 * Instructions:
 * 1. Open your Google Sheet
 * 2. Go to Extensions → Apps Script
 * 3. Paste this code
 * 4. Replace YOUR_SHEET_ID with your actual Google Sheet ID
 * 5. Replace 'Sheet1' with your actual sheet name if different
 * 6. Deploy as Web App (see GOOGLE_SHEETS_SETUP.md for details)
 */

// Configuration - UPDATE THESE VALUES
const SHEET_ID = '1UbDA3BmsSfq0_WQan2-fTpRJ0YulvPWQn56Q_QPHsds'; // Your Google Sheet ID
const SHEET_NAME = 'Sheet1'; // Replace with your sheet name if different

/**
 * Main function to handle POST requests from the form
 */
function doPost(e) {
  try {
    // Log the incoming request for debugging
    Logger.log('POST request received');
    Logger.log('postData: ' + JSON.stringify(e.postData));
    Logger.log('parameters: ' + JSON.stringify(e.parameter));
    
    // Parse the incoming data
    let data = {};
    
    // Try to parse JSON from postData.contents
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
        Logger.log('Parsed JSON data: ' + JSON.stringify(data));
      } catch (parseError) {
        Logger.log('JSON parse error: ' + parseError.toString());
        // Try to get data from parameters instead
        data = e.parameter || {};
      }
    } else if (e.parameter) {
      // Fallback: get data from URL parameters
      data = e.parameter;
      Logger.log('Using parameter data: ' + JSON.stringify(data));
    }
    
    // Validate that we have data
    if (!data || Object.keys(data).length === 0) {
      throw new Error('No data received in request');
    }
    
    // Get the active spreadsheet
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    // Check if sheet exists
    if (!sheet) {
      throw new Error('Sheet "' + SHEET_NAME + '" not found. Please check the sheet name.');
    }
    
    // Prepare the row data
    const rowData = [
      new Date(), // Timestamp
      data.fullName || '',
      data.email || '',
      data.phone || '',
      data.areaOfInterest || ''
    ];
    
    Logger.log('Appending row: ' + JSON.stringify(rowData));
    
    // Append the data to the sheet
    sheet.appendRow(rowData);
    
    Logger.log('Data successfully appended to sheet');
    
    // Send confirmation email
    try {
      sendConfirmationEmail(data);
      Logger.log('Confirmation email sent successfully');
    } catch (emailError) {
      Logger.log('Error sending email: ' + emailError.toString());
      // Don't fail the whole request if email fails
    }
    
    // Return success response
    // Use HtmlService for better CORS handling
    return HtmlService.createHtmlOutput(
      JSON.stringify({
        'status': 'success',
        'message': 'Form submitted successfully'
      })
    ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
      
  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    Logger.log('Error stack: ' + error.stack);
    
    // Return error response
    return HtmlService.createHtmlOutput(
      JSON.stringify({
        'status': 'error',
        'message': error.toString()
      })
    ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Google Apps Script is working!',
      'sheetId': SHEET_ID
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Handle OPTIONS request for CORS preflight
 */
function doOptions() {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Send confirmation email to the registrant
 */
function sendConfirmationEmail(data) {
  // Extract first name from full name
  const firstName = data.fullName ? data.fullName.split(' ')[0] : 'Valued Student';
  const email = data.email;
  const areaOfInterest = data.areaOfInterest || 'your selected area';
  
  // Email subject
  const subject = 'Registration Confirmation - Tech School | DesignU';
  
  // Email body with HTML formatting
  const htmlBody = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body {
          font-family: 'Inter', Arial, sans-serif;
          line-height: 1.6;
          color: #333333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .header {
          background: linear-gradient(135deg, #1B2B40 0%, #273171 100%);
          color: white;
          padding: 30px 20px;
          text-align: center;
          border-radius: 8px 8px 0 0;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 700;
        }
        .content {
          background: #ffffff;
          padding: 30px 20px;
          border: 1px solid #E5E7EB;
          border-top: none;
        }
        .greeting {
          font-size: 18px;
          font-weight: 600;
          color: #1B2B40;
          margin-bottom: 20px;
        }
        .message {
          color: #666666;
          margin-bottom: 20px;
          line-height: 1.8;
        }
        .details {
          background: #F8F9FA;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }
        .details h3 {
          color: #1B2B40;
          margin-top: 0;
          font-size: 16px;
          font-weight: 600;
        }
        .detail-row {
          margin: 10px 0;
          padding: 8px 0;
          border-bottom: 1px solid #E5E7EB;
        }
        .detail-row:last-child {
          border-bottom: none;
        }
        .detail-label {
          font-weight: 600;
          color: #1B2B40;
          display: inline-block;
          width: 140px;
        }
        .detail-value {
          color: #666666;
        }
        .cta {
          background: #F7A51C;
          color: white;
          padding: 15px 30px;
          text-decoration: none;
          border-radius: 8px;
          display: inline-block;
          margin: 20px 0;
          font-weight: 600;
        }
        .footer {
          background: #F8F9FA;
          padding: 20px;
          text-align: center;
          border-radius: 0 0 8px 8px;
          font-size: 14px;
          color: #666666;
        }
        .footer a {
          color: #1B2B40;
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>DesignU Tech School</h1>
      </div>
      <div class="content">
        <div class="greeting">Hello ${firstName},</div>
        
        <div class="message">
          Thank you for registering for our Tech School program! We're excited to have you join us on this journey to transform your career.
        </div>
        
        <div class="message">
          We have successfully received your registration and will contact you shortly with more details about the program, including start dates, schedule, and next steps.
        </div>
        
        <div class="details">
          <h3>Your Registration Details:</h3>
          <div class="detail-row">
            <span class="detail-label">Full Name:</span>
            <span class="detail-value">${data.fullName || 'N/A'}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${data.email || 'N/A'}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Phone:</span>
            <span class="detail-value">${data.phone || 'N/A'}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Area of Interest:</span>
            <span class="detail-value">${formatAreaOfInterest(areaOfInterest)}</span>
          </div>
        </div>
        
        <div class="message">
          <strong>What's Next?</strong><br>
          Our team will review your registration and reach out to you within 24-48 hours with:
          <ul style="color: #666666; line-height: 2;">
            <li>Program schedule and important dates</li>
            <li>Payment instructions (if applicable)</li>
            <li>Required materials and preparation steps</li>
            <li>Access to our learning platform</li>
          </ul>
        </div>
        
        <div class="message">
          If you have any questions in the meantime, please don't hesitate to contact us:
          <br><br>
          <strong>Phone:</strong> +234 916 463 8956<br>
          <strong>Email:</strong> info@designu.io<br>
          <strong>Address:</strong> 2 Insha-Allah close, off Ramat crescent, Ogudu, Lagos
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://designu.io" class="cta">Visit Our Website</a>
        </div>
      </div>
      
      <div class="footer">
        <p>
          <strong>DesignU</strong><br>
          Transform Your Career Today<br>
          <a href="https://designu.io">www.designu.io</a>
        </p>
        <p style="font-size: 12px; margin-top: 15px; color: #999999;">
          This is an automated confirmation email. Please do not reply to this message.
        </p>
      </div>
    </body>
    </html>
  `;
  
  // Plain text version for email clients that don't support HTML
  const plainBody = `
Hello ${firstName},

Thank you for registering for our Tech School program! We're excited to have you join us on this journey to transform your career.

We have successfully received your registration and will contact you shortly with more details about the program.

Your Registration Details:
- Full Name: ${data.fullName || 'N/A'}
- Email: ${data.email || 'N/A'}
- Phone: ${data.phone || 'N/A'}
- Area of Interest: ${formatAreaOfInterest(areaOfInterest)}

What's Next?
Our team will review your registration and reach out to you within 24-48 hours with program schedule, payment instructions, and access details.

If you have any questions, please contact us:
Phone: +234 916 463 8956
Email: info@designu.io
Address: 2 Insha-Allah close, off Ramat crescent, Ogudu, Lagos

Visit our website: https://designu.io

---
DesignU - Transform Your Career Today
www.designu.io

This is an automated confirmation email. Please do not reply to this message.
  `;
  
  // Send the email
  GmailApp.sendEmail(
    email,
    subject,
    plainBody,
    {
      htmlBody: htmlBody,
      name: 'DesignU Tech School'
    }
  );
}

/**
 * Format area of interest for display
 */
function formatAreaOfInterest(area) {
  const areaMap = {
    'social-media-management': 'Social Media Management',
    'digital-marketing': 'Digital Marketing',
    'content-writing': 'Content Writing',
    'video-editing': 'Video Editing',
    'advertising': 'Advertising',
    'all-areas': 'All Areas'
  };
  
  return areaMap[area] || area.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

/**
 * Test function - you can run this to test the script
 * (Optional - for testing purposes only)
 */
function testDoPost() {
  const testData = {
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+1234567890',
    areaOfInterest: 'Digital Marketing'
  };
  
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}

/**
 * Test email function - you can run this to test email sending
 * (Optional - for testing purposes only)
 */
function testEmail() {
  const testData = {
    fullName: 'John Doe',
    email: 'your-email@example.com', // Replace with your email for testing
    phone: '+234 916 463 8956',
    areaOfInterest: 'digital-marketing'
  };
  
  sendConfirmationEmail(testData);
  Logger.log('Test email sent!');
}
