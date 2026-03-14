import fs from 'fs';
import path from 'path';

const mdContent = fs.readFileSync('Full_Documentation.md', 'utf8');
const codeContent = fs.readFileSync('project_code.md', 'utf8');

// Simple Markdown to HTML-ish conversion for the main sections
const sections = mdContent.split('## ').slice(1);
let mainContentHtml = '';

sections.forEach(section => {
    const lines = section.split('\n');
    const title = lines[0];
    const content = lines.slice(1).join('<br>').replace(/```bash\s+([\s\S]*?)```/g, '<pre>$1</pre>').replace(/`([\s\S]*?)`/g, '<code>$1</code>');
    mainContentHtml += `<section id="${title.toLowerCase().replace(/\s+/g, '-')}"><h2>${title}</h2><div>${content}</div></section>`;
});

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Secure Cloud File Sharing System - Full Documentation</title>
    <style>
        :root {
            --primary: #2563eb;
            --secondary: #1e293b;
            --accent: #3b82f6;
            --bg: #f8fafc;
            --text: #1e293b;
            --code-bg: #f1f5f9;
        }
        body {
            font-family: 'Inter', -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, oxygen, ubuntu, cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            line-height: 1.6;
            color: var(--text);
            background: var(--bg);
            margin: 0;
            padding: 40px;
        }
        .container {
            max-width: 1000px;
            margin: 0 auto;
            background: #fff;
            padding: 60px;
            border-radius: 12px;
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
        }
        h1 {
            font-size: 3rem;
            text-align: center;
            color: var(--secondary);
            margin-bottom: 2rem;
            border-bottom: 4px solid var(--primary);
            padding-bottom: 1rem;
        }
        h2 {
            font-size: 1.75rem;
            color: var(--primary);
            margin-top: 2.5rem;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 0.5rem;
        }
        .hero-img {
            width: 100%;
            border-radius: 8px;
            margin: 2rem 0;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }
        pre {
            background: var(--code-bg);
            padding: 1.25rem;
            border-radius: 8px;
            overflow-x: auto;
            font-size: 0.875rem;
            border: 1px solid #e2e8f0;
        }
        code {
            font-family: 'Fira Code', 'Roboto Mono', monospace;
            background: var(--code-bg);
            padding: 0.2rem 0.4rem;
            border-radius: 4px;
        }
        .toc {
            background: #f8fafc;
            padding: 2rem;
            border-radius: 8px;
            margin: 3rem 0;
            border: 1px solid #e2e8f0;
        }
        .toc ul { list-style: none; padding: 0; }
        .toc li { margin-bottom: 0.75rem; }
        .toc a { text-decoration: none; color: var(--primary); font-weight: 500; font-size: 1.1rem; }
        .toc a:hover { text-decoration: underline; }
        .appendix {
            margin-top: 5rem;
            border-top: 8px solid var(--secondary);
            padding-top: 3rem;
        }
        .footer {
            text-align: center;
            margin-top: 4rem;
            color: #94a3b8;
            font-size: 0.875rem;
        }
        @media print {
            body { padding: 0; background: #fff; }
            .container { box-shadow: none; border: none; max-width: 100%; padding: 0; }
            h1 { font-size: 2.5rem; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Secure Cloud File Sharing System<br><small style="font-size: 1.25rem; font-weight: normal; color: #64748b;">Enterprise Project Documentation (All-in-One)</small></h1>
        
        <div class="toc">
            <h2>Quick Navigation</h2>
            <ul>
                ${sections.map(s => {
    const title = s.split('\n')[0];
    return `<li><a href="#${title.toLowerCase().replace(/\s+/g, '-')}">${title}</a></li>`;
}).join('')}
                <li><a href="#appendix-source-code">Appendix: Full Source Code Repository</a></li>
            </ul>
        </div>

        <section id="architecture-diagram">
            <h2>System Architecture Visual</h2>
             <img src="project_architecture_1773072261801.png" class="hero-img" alt="Enterprise Architecture Overview">
        </section>

        ${mainContentHtml}

        <div class="appendix" id="appendix-source-code">
            <h2>Appendix: Consolidated Source Code</h2>
            <p style="color: #64748b; margin-bottom: 2rem;">Total project source code for auditing and reference (Unified Codebase Fragment).</p>
            <pre>${codeContent.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
        </div>

        <div class="footer">
            &copy; 2026 Secure Cloud File Sharing Project | Author: Project Team | Generated with Antigravity AI Documentation Suite
        </div>
    </div>
</body>
</html>
`;

fs.writeFileSync('FULL_DOCUMENTATION.html', htmlContent);
console.log('HTML Documentation generated successfully!');
