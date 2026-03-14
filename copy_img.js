const fs = require('fs');
const path = require('path');

const src = "C:/Users/VARUN360/.gemini/antigravity/brain/9ecb3e19-a59f-43d5-9f86-306574225c33/project_architecture_1773072261801.png";
const dest = "c:/Users/VARUN360/OneDrive/Desktop/cloud-project/mern-file-sharing/project_architecture_1773072261801.png";

try {
    fs.copyFileSync(src, dest);
    console.log('Successfully copied the architecture diagram.');
} catch (error) {
    console.error('Error copying file:', error);
}
