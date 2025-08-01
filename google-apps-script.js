/**
 * Google Apps Script for handling form submissions from GitHub Pages website
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to https://script.google.com/
 * 2. Create a new project and paste this code
 * 3. Run the 'setup' function once to create the spreadsheet
 * 4. Deploy as web app with execute permissions set to "Anyone"
 * 5. Copy the web app URL and update GOOGLE_SCRIPT_URL in script.js
 */

// Configuration
const SPREADSHEET_NAME = 'Form Submissions';
const SHEET_NAME = 'Responses';

/**
 * Setup function - Run this once to create the spreadsheet and set up headers
 */
function setup() {
  const spreadsheet = getOrCreateSpreadsheet();
  const sheet = getOrCreateSheet(spreadsheet);
  setupHeaders(sheet);
  
  Logger.log('Setup complete! Spreadsheet ID: ' + spreadsheet.getId());
  Logger.log('Spreadsheet URL: ' + spreadsheet.getUrl());
}

/**
 * Main function to handle HTTP POST requests from the form
 */
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Log the received data for debugging
    Logger.log('Received data:', data);
    
    // Get or create the spreadsheet and sheet
    const spreadsheet = getOrCreateSpreadsheet();
    const sheet = getOrCreateSheet(spreadsheet);
    
    // Ensure headers exist
    if (sheet.getLastRow() === 0) {
      setupHeaders(sheet);
    }
    
    // Add the data to the sheet
    const result = addDataToSheet(sheet, data);
    
    if (result.success) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: true,
          message: 'Data saved successfully',
          row: result.row
        }))
        .setMimeType(ContentService.MimeType.JSON);
    } else {
      throw new Error(result.error);
    }
    
  } catch (error) {
    Logger.log('Error in doPost:', error);
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle HTTP GET requests (optional - for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      message: 'Form submission endpoint is working!',
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Get or create the main spreadsheet
 */
function getOrCreateSpreadsheet() {
  // Try to find existing spreadsheet
  const files = DriveApp.getFilesByName(SPREADSHEET_NAME);
  
  if (files.hasNext()) {
    const file = files.next();
    return SpreadsheetApp.openById(file.getId());
  } else {
    // Create new spreadsheet
    return SpreadsheetApp.create(SPREADSHEET_NAME);
  }
}

/**
 * Get or create the responses sheet
 */
function getOrCreateSheet(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  
  return sheet;
}

/**
 * Set up the column headers
 */
function setupHeaders(sheet) {
  const headers = [
    'Timestamp',
    'Name',
    'Email',
    'Phone',
    'Company',
    'Category',
    'Message',
    'Submission Date'
  ];
  
  // Add headers to the first row
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format the header row
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#4285f4');
  headerRange.setFontColor('white');
  
  // Auto-resize columns
  sheet.autoResizeColumns(1, headers.length);
  
  // Freeze the header row
  sheet.setFrozenRows(1);
}

/**
 * Add form data to the sheet
 */
function addDataToSheet(sheet, data) {
  try {
    // Prepare the row data
    const submissionDate = new Date();
    const rowData = [
      data.timestamp || submissionDate.toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.company || '',
      data.category || '',
      data.message || '',
      submissionDate
    ];
    
    // Add the data to the next available row
    const nextRow = sheet.getLastRow() + 1;
    sheet.getRange(nextRow, 1, 1, rowData.length).setValues([rowData]);
    
    // Format the timestamp columns
    sheet.getRange(nextRow, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    sheet.getRange(nextRow, 8).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    
    // Auto-resize columns if needed
    sheet.autoResizeColumns(1, rowData.length);
    
    Logger.log('Data added successfully to row:', nextRow);
    
    return {
      success: true,
      row: nextRow
    };
    
  } catch (error) {
    Logger.log('Error adding data to sheet:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Test function to verify the setup
 */
function testSubmission() {
  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    phone: '123-456-7890',
    company: 'Test Company',
    category: 'general',
    message: 'This is a test submission',
    timestamp: new Date().toISOString()
  };
  
  const spreadsheet = getOrCreateSpreadsheet();
  const sheet = getOrCreateSheet(spreadsheet);
  
  if (sheet.getLastRow() === 0) {
    setupHeaders(sheet);
  }
  
  const result = addDataToSheet(sheet, testData);
  Logger.log('Test result:', result);
  
  return result;
}

/**
 * Get all submissions (optional utility function)
 */
function getAllSubmissions() {
  const spreadsheet = getOrCreateSpreadsheet();
  const sheet = getOrCreateSheet(spreadsheet);
  
  if (sheet.getLastRow() <= 1) {
    return [];
  }
  
  const data = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  
  return data.map(row => ({
    timestamp: row[0],
    name: row[1],
    email: row[2],
    phone: row[3],
    company: row[4],
    category: row[5],
    message: row[6],
    submissionDate: row[7]
  }));
}

/**
 * Clear all data (use with caution!)
 */
function clearAllData() {
  const spreadsheet = getOrCreateSpreadsheet();
  const sheet = getOrCreateSheet(spreadsheet);
  
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).clear();
  }
  
  Logger.log('All data cleared');
}