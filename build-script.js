const fs = require('fs');
const path = require('path');

// Paths
const frontendDist = path.join(__dirname, 'frontend', 'dist');
const adminDist = path.join(__dirname, 'admin', 'dist');
const targetAdminDir = path.join(frontendDist, 'admin');

// Ensure frontend dist exists
if (!fs.existsSync(frontendDist)) {
    console.error('Frontend build not found!');
    process.exit(1);
}

// Ensure admin dist exists
if (!fs.existsSync(adminDist)) {
    console.error('Admin build not found!');
    process.exit(1);
}

// Create /admin directory inside frontend dist
if (!fs.existsSync(targetAdminDir)) {
    fs.mkdirSync(targetAdminDir, { recursive: true });
}

// Function to copy directory recursively
function copyDir(src, dest) {
    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (let entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            if (!fs.existsSync(destPath)) {
                fs.mkdirSync(destPath);
            }
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

console.log('Copying Admin build to Frontend/admin...');
copyDir(adminDist, targetAdminDir);
console.log('Success! Combined build created in frontend/dist');
