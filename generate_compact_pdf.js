import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Get current directory
const rootDir = process.cwd();

// Only include the main files
const INCLUDE_PATHS = [
    'backend/server.js',
    'backend/controllers/fileController.js',
    'backend/controllers/authController.js',
    'backend/controllers/adminController.js',
    'backend/routes/fileRoutes.js',
    'backend/routes/authRoutes.js',
    'backend/routes/adminRoutes.js',
    'backend/models/User.js',
    'backend/models/File.js',
    'backend/utils/securityMonitor.js',
    'frontend/src/main.jsx',
    'frontend/src/App.jsx',
    'frontend/src/pages/Dashboard.jsx',
    'frontend/src/pages/Auth.jsx',
    'frontend/src/pages/Login.jsx',
    'frontend/src/pages/Register.jsx'
];

let htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
<style>
    @font-face {
        font-family: 'Consolas';
        src: local('Consolas');
    }
    body {
        font-family: 'Consolas', monospace;
        font-size: 8px; /* Very small text to keep page count low */
        line-height: 1.1;
        margin: 0;
        padding: 5mm;
        background: white;
        color: black;
    }
    h2 {
        font-size: 10px;
        color: #d14;
        margin: 5px 0 2px 0;
        border-bottom: 1px solid #ccc;
        page-break-after: avoid;
    }
    h1 {
        font-size: 16px;
        text-align: center;
        margin-bottom: 5px;
    }
    pre {
        margin: 0;
        white-space: pre-wrap;
        word-wrap: break-word;
    }
    /* Two-column layout */
    .columns {
        column-count: 2;
        column-gap: 10px;
        column-rule: 1px solid #ccc;
    }
    /* Avoid breaking code blocks inside columns where possible */
    .file-block {
        break-inside: avoid;
        margin-bottom: 10px;
    }
</style>
</head>
<body>
    <h1>MERN File Sharing - Core Source Code</h1>
    <div class="columns">
`;

let totalFilesIncluded = 0;

for (const relPath of INCLUDE_PATHS) {
    const filePath = path.join(rootDir, relPath);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Basic minification to save space: remove multiple empty lines
        content = content.replace(/\n\s*\n/g, '\n'); 
        
        // Escape HTML
        content = content.replace(/&/g, '&amp;')
                         .replace(/</g, '&lt;')
                         .replace(/>/g, '&gt;');

        htmlContent += `
        <div class="file-block">
            <h2>${relPath}</h2>
            <pre>${content}</pre>
        </div>
        `;
        totalFilesIncluded++;
    } else {
        console.warn('File not found:', relPath);
    }
}

htmlContent += `
    </div>
</body>
</html>
`;

const tempHtmlPath = path.join(rootDir, 'CompactCode.html');
fs.writeFileSync(tempHtmlPath, htmlContent);

console.log('Included', totalFilesIncluded, 'files. HTML file generated.');

console.log('Converting HTML to PDF via Edge/Chrome...');

const pdfPath = path.join(rootDir, 'Main_Source_Code.pdf');

const browserPaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];

let browserPath = browserPaths.find(p => fs.existsSync(p));

if (browserPath) {
    try {
        console.log('Using browser at:', browserPath);
        const edgeCmd = `"${browserPath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${pdfPath}" "file:///${tempHtmlPath.replace(/\\/g, '/')}"`;
        execSync(edgeCmd, { stdio: 'inherit' });
        console.log('Successfully generated PDF at: ' + pdfPath);
    } catch (e) {
        console.log('Failed to generate PDF automatically.');
        console.error(e.message);
    }
} else {
    console.log('No Chrome/Edge found in standard locations. Please open CompactCode.html manually and print to PDF.');
}
