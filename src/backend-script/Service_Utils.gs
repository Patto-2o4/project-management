/**
 * @fileOverview Helper functions.
 */

const Service_Utils = {
  createJsonResponse: function(data, statusCode = 200) {
    return ContentService.createTextOutput(JSON.stringify(data))
      .setMimeType(ContentService.MimeType.JSON);
  }
};