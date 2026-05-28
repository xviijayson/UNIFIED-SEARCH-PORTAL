const http = require('http');
const fs = require('fs');
const path = require('path');
const busboy = require('busboy');

const PORT = 3000;

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
  console.log('✓ Created data directory');
}

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // File upload API endpoint
  if (req.url === '/api/upload-file' && req.method === 'POST') {
    const bb = busboy({ headers: req.headers });
    const writes = [];
    let uploadError = null;
    
    bb.on('file', (fieldname, file, info) => {
      if (uploadError) {
        file.resume();
        return;
      }
      
      const { filename, encoding, mimeType } = info;
      
      // Only accept CSV files
      if (!filename.endsWith('.csv')) {
        uploadError = { status: 400, error: 'Only CSV files are allowed' };
        file.resume();
        return;
      }

      const filepath = path.join(dataDir, filename);
      const writeStream = fs.createWriteStream(filepath);
      
      file.pipe(writeStream);
      
      writes.push(new Promise((resolve, reject) => {
        writeStream.on('finish', () => {
        console.log(`✓ Uploaded: ${filename}`);
          resolve(filename);
        });

        writeStream.on('error', (err) => {
        console.error('Upload error:', err);
          reject(err);
        });
      }));
    });

    bb.on('error', (err) => {
      console.error('Busboy error:', err);
      uploadError = { status: 500, error: 'Upload error' };
    });

    bb.on('finish', async () => {
      if (uploadError) {
        res.writeHead(uploadError.status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: uploadError.error }));
        return;
      }

      if (writes.length === 0) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'No file uploaded' }));
        return;
      }

      try {
        await Promise.all(writes);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'File uploaded successfully' }));
      } catch {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Upload failed' }));
      }
    });

    req.pipe(bb);
    return;
  }

  // List uploaded CSV files (for dynamic loading)
  if (req.url === '/api/list-files' && req.method === 'GET') {
    try {
      const files = fs.readdirSync(dataDir)
        .filter(f => f.endsWith('.csv'))
        .map(f => ({
          name: f,
          path: `/data/${f}`
        }));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, files }));
    } catch (err) {
      console.error('List files error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'Failed to list files' }));
    }
    return;
  }

  // Default to unified-search-updated.html for root, then index.html as fallback
  let filePath = req.url === '/' ? '/unified-search-updated.html' : req.url;
  filePath = path.join(__dirname, filePath);
  
  // If unified-search-updated.html doesn't exist, try index.html
  if (req.url === '/' && !fs.existsSync(filePath)) {
    filePath = path.join(__dirname, '/index.html');
  }

  // Get file extension
  const ext = path.extname(filePath).toLowerCase();

  // Set content type
  const contentTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.csv': 'text/csv'
  };

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - File Not Found</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end('Server Error', 'utf-8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'text/plain' });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`✓ Server running at http://localhost:${PORT}`);
  console.log(`✓ Data directory: ${dataDir}`);
  console.log(`✓ Press Ctrl+C to stop`);
});
