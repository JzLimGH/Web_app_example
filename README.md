# GitHub Pages Form to Google Sheets

A modern, responsive website that collects user form data and automatically saves it to a Google Sheet. Perfect for contact forms, surveys, lead generation, and data collection.

## 🚀 Features

- **Modern Design**: Clean, responsive UI that works on all devices
- **Real-time Validation**: Instant form validation with visual feedback
- **Google Sheets Integration**: Automatic data saving to Google Sheets
- **GitHub Pages Hosting**: Free hosting with custom domain support
- **No Backend Required**: Serverless architecture using Google Apps Script
- **Accessibility**: WCAG compliant with screen reader support
- **Performance**: Optimized loading and submission experience

## 📋 Form Fields

- Name (required)
- Email (required)
- Phone Number
- Company/Organization
- Category (dropdown)
- Message/Comments
- Automatic timestamp

## 🛠️ Setup Instructions

### Step 1: Fork/Clone this Repository

1. Fork this repository or clone it to your local machine
2. Upload the files to your GitHub repository

### Step 2: Set Up Google Apps Script

1. Go to [Google Apps Script](https://script.google.com/)
2. Click "New Project"
3. Delete the default code and paste the content from `google-apps-script.js`
4. Save the project with a name like "Form Handler"

### Step 3: Initialize the Google Sheet

1. In Google Apps Script, run the `setup()` function:
   - Click on the function dropdown and select "setup"
   - Click the "Run" button
   - Grant necessary permissions when prompted
2. Check the logs (View → Logs) for the spreadsheet URL
3. Open the spreadsheet URL to verify it was created with proper headers

### Step 4: Deploy the Apps Script as Web App

1. In Google Apps Script, click "Deploy" → "New Deployment"
2. Choose "Web app" as the type
3. Set the following configuration:
   - **Description**: Form Handler
   - **Execute as**: Me
   - **Who has access**: Anyone
4. Click "Deploy"
5. Copy the Web App URL (it will look like: `https://script.google.com/macros/s/SCRIPT_ID/exec`)

### Step 5: Update the Website Configuration

1. Open `script.js` in your repository
2. Replace `YOUR_SCRIPT_ID` in the `GOOGLE_SCRIPT_URL` with your actual script ID from step 4
3. The line should look like:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_ACTUAL_SCRIPT_ID/exec';
   ```

### Step 6: Enable GitHub Pages

1. Go to your GitHub repository settings
2. Scroll down to "Pages" section
3. Under "Source", select "Deploy from a branch"
4. Choose "main" branch and "/ (root)" folder
5. Click "Save"
6. Your site will be available at `https://yourusername.github.io/repository-name`

### Step 7: Test the Integration

1. Visit your GitHub Pages website
2. Fill out the form with test data
3. Submit the form
4. Check your Google Sheet to verify the data was saved
5. Check the Google Apps Script logs for any errors

## 🔧 Customization

### Modify Form Fields

To add, remove, or modify form fields:

1. Update the HTML in `index.html`
2. Update the JavaScript data collection in `script.js`
3. Update the Google Apps Script headers in `google-apps-script.js`
4. Update the CSS styling in `styles.css` if needed

### Styling Customization

- Colors: Modify the CSS custom properties in `styles.css`
- Fonts: Change the Google Fonts import in `index.html`
- Layout: Adjust the CSS Grid/Flexbox properties
- Animations: Modify the CSS animations and transitions

### Advanced Features

- **Email Notifications**: Add email sending functionality in Google Apps Script
- **Data Validation**: Add server-side validation in the Apps Script
- **Multiple Sheets**: Route different form types to different sheets
- **File Uploads**: Add file upload support (requires additional setup)

## 🐛 Troubleshooting

### Form Not Submitting

1. Check browser console for JavaScript errors
2. Verify the Google Apps Script URL is correct
3. Ensure the Apps Script is deployed with "Anyone" access
4. Check Apps Script execution logs for errors

### Data Not Appearing in Sheet

1. Verify the Google Apps Script `setup()` function was run successfully
2. Check that the spreadsheet was created and has proper headers
3. Look at the Apps Script logs for error messages
4. Ensure the script has permission to access Google Sheets

### CORS Errors

- This is normal when using `no-cors` mode with Google Apps Script
- The form should still work despite console warnings
- Data should appear in the Google Sheet

### GitHub Pages Not Loading

1. Check that the repository is public (or GitHub Pro for private repos)
2. Verify GitHub Pages is enabled in repository settings
3. Ensure `index.html` is in the root directory
4. Wait a few minutes for deployment to complete

## 📊 Google Sheet Structure

The data will be organized in the following columns:

| Timestamp | Name | Email | Phone | Company | Category | Message | Submission Date |
|-----------|------|-------|-------|---------|----------|---------|-----------------|

## 🔒 Security & Privacy

- Form data is transmitted securely via HTTPS
- Google Sheets access is controlled through Google's authentication
- No sensitive data is stored in the client-side code
- Consider adding privacy policy and terms of service
- Regular backup of Google Sheets data is recommended

## 📈 Analytics & Monitoring

- Monitor form submissions through Google Sheets
- Use Google Apps Script logs for debugging
- Consider adding Google Analytics for usage tracking
- Set up email notifications for new submissions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review Google Apps Script logs
3. Search existing GitHub issues
4. Create a new issue with detailed information

## 🚀 Live Demo

[View Demo](https://yourusername.github.io/repository-name) (Replace with your actual GitHub Pages URL)

---

**Built with ❤️ using GitHub Pages, Google Apps Script, and modern web technologies.**