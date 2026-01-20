# Google Sheets Integration Setup Guide

This guide will help you connect the Tech School registration form to your Google Sheet.

## ✅ Current Configuration

- **Sheet ID**: `1UbDA3BmsSfq0_WQan2-fTpRJ0YulvPWQn56Q_QPHsds`
- **Script URL**: `https://script.google.com/macros/s/AKfycbzQmseuS_g_HotHi_UgxjEOZhDUfirRNwV8sPd-HLK41QE3bWkd8_5KCUZ0SaMalKVl/exec`

## Step 1: Prepare Your Google Sheet

1. Open your Google Sheet (or create a new one)
2. In the first row, add these column headers:
   - **Column A**: Timestamp
   - **Column B**: Full Name
   - **Column C**: Email Address
   - **Column D**: Phone Number
   - **Column E**: Area of Interest

3. Note your Google Sheet ID from the URL:
   - The URL looks like: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`
   - Copy the `YOUR_SHEET_ID` part

## Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions** → **Apps Script**
2. Delete any existing code
3. Copy and paste the code from `google-apps-script.js` (or see below)
4. Replace `YOUR_SHEET_ID` with your actual Sheet ID (from Step 1)
5. Replace `Sheet1` with your actual sheet name if different

## Step 3: Enable Gmail API (for Email Confirmations)

The script sends confirmation emails. You need to enable Gmail access:

1. In Apps Script editor, click **Run** on any function (like `testEmail`)
2. When prompted, click **Review Permissions**
3. Select your Google account
4. Click **Advanced** → **Go to [Project Name] (unsafe)**
5. Click **Allow** to grant Gmail access
6. This only needs to be done once

## Step 4: Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to **Select type** → Choose **Web app**
3. Configure the deployment:
   - **Description**: "Tech School Form Handler" (or any description)
   - **Execute as**: Select **Me** (your email)
   - **Who has access**: Select **Anyone** (important for public forms)
4. Click **Deploy**
5. **Copy the Web App URL** - you'll need this for the next step
6. Click **Authorize access** and grant permissions when prompted

## Step 5: Update Your Website

1. Open `js/main.js`
2. Find the line: `const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';`
3. Replace `YOUR_GOOGLE_SCRIPT_URL_HERE` with the Web App URL from Step 3

## Step 6: Test the Integration

1. Open your website and navigate to the Tech School page
2. Fill out and submit the form
3. Check your Google Sheet - you should see the new entry

## Email Confirmation Features

The script automatically sends a personalized confirmation email to each registrant:
- ✅ Uses first name for personalization
- ✅ Professional HTML email template
- ✅ Includes registration details
- ✅ Next steps information
- ✅ Contact information

### Testing Email Functionality

1. In Apps Script editor, select `testEmail` function
2. Update the email address in the function (line with `your-email@example.com`)
3. Click **Run** (▶️)
4. Check your email inbox for the test confirmation

## Troubleshooting

### Form submissions not appearing in Sheet
- Verify the Sheet ID is correct
- Check that the sheet name matches exactly (case-sensitive)
- Ensure the Web App is deployed with "Anyone" access
- Check the Apps Script execution log for errors

### Emails not being sent
- Make sure you've authorized Gmail access (Step 3)
- Check Apps Script execution log for email errors
- Verify the email address in the form is valid
- Check your Gmail quota limits

### Permission errors
- Make sure you authorized the script when deploying
- Re-deploy the web app if needed
- Grant Gmail permissions if emails aren't sending

### CORS errors
- Ensure the Web App URL is correct
- Check that the deployment has "Anyone" access

## Security Notes

- The Web App URL is public - anyone with the URL can submit data
- Consider adding basic validation or rate limiting in the Apps Script
- For production, consider adding additional security measures
