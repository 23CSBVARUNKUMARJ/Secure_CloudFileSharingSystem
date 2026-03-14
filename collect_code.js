import fs from 'fs';
import path from 'path';

const EXCLUDE_DIRS = ['node_modules', '.git', 'dist', 'build', 'uploads', '.vscode', 'temp_cloud_build_zip'];
const EXCLUDE_FILES = [
    'project_code.md', 
    'project_code.pdf', 
    'FULL_DOCUMENTATION.html', 
    'Secure_Cloud_Project_Code.pdf', 
    'Cloud_Project.zip', 
    'package-lock.json',
    'ip.tmp',
    'exclude.txt'
];
const INCLUDE_EXTENSIONS = ['.js', '.jsx', '.css', '.html', '.bat', '.json', '.md'];

function getAllFiles(dirPath, arrayOfFiles = []) {
    const files = fs.readdirSync(dirPath);

    files.forEach(function (file) {
        if (EXCLUDE_DIRS.includes(file)) return;
        if (EXCLUDE_FILES.includes(file)) return;

        const fullPath = path.join(dirPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
        } else {
            const ext = path.extname(file);
            if (INCLUDE_EXTENSIONS.includes(ext)) {
                arrayOfFiles.push(fullPath);
            }
        }
    });

    return arrayOfFiles;
}

const rootDir = process.cwd();
const files = getAllFiles(rootDir);
let mdContent = "# Project Source Code: Secure Cloud File Sharing System\n\n";

// Ensure project_code.md doesn't include itself if it exists (though it's in EXCLUDE_FILES)
files.forEach(file => {
    const relativePath = path.relative(rootDir, file);
    const content = fs.readFileSync(file, 'utf8');
    const ext = path.extname(file).slice(1) || 'text';

    mdContent += `## File: ${relativePath}\n`;
    mdContent += "```" + (ext === 'md' ? 'markdown' : ext) + "\n";
    mdContent += content + "\n";
    mdContent += "```\n\n";
});

fs.writeFileSync('project_code.md', mdContent);
console.log(`Successfully collected ${files.length} files into project_code.md`);
