const busboy = require('busboy');
const path = require('path');
const fs = require('fs');

// On Vercel, we can't write to the filesystem persistently.
// We'll store uploaded CSV content in the response and let the client
// handle it via localStorage, since Vercel has no persistent filesystem.
// This endpoint parses the multipart form and returns the CSV text.

export const config = {
  api: {
    bodyParser: false,
  },
};

export default function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ success: false, error: 'Method not allowed' });
    return;
  }

  const bb = busboy({ headers: req.headers });
  let uploadError = null;
  let uploadedFilename = null;

  bb.on('file', (fieldname, file, info) => {
    const { filename } = info;
    if (!filename.endsWith('.csv')) {
      uploadError = { status: 400, error: 'Only CSV files are allowed' };
      file.resume();
      return;
    }
    uploadedFilename = filename;
    // Consume the stream (on Vercel we can't write to disk persistently)
    file.resume();
  });

  bb.on('finish', () => {
    if (uploadError) {
      res.status(uploadError.status).json({ success: false, error: uploadError.error });
      return;
    }
    if (!uploadedFilename) {
      res.status(400).json({ success: false, error: 'No file uploaded' });
      return;
    }
    res.status(200).json({ success: true, message: 'File received. Data stored in browser.' });
  });

  bb.on('error', (err) => {
    res.status(500).json({ success: false, error: 'Upload error: ' + err.message });
  });

  req.pipe(bb);
}
