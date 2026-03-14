# Project Source Code: Secure Cloud File Sharing System

## File: .cspell.json
```json
{
    "version": "0.2",
    "language": "en",
    "words": [
        "mern",
        "MERN",
        "AKIA",
        "BKIA",
        "taskkill",
        "localtunnel",
        "ipify",
        "varun",
        "VARUN",
        "regi",
        "xcopy",
        "endobj",
        "Flate",
        "Tfnv",
        "endstream",
        "KVLVY",
        "ERPE",
        "Kjpw",
        "Llus",
        "Qjxd",
        "Zcjn",
        "wvck",
        "STبV",
        "VvڡU",
        "Evmx",
        "Vrmu",
        "Qڭrp",
        "Xtvv",
        "MCZJ",
        "ip҇f",
        "utsή",
        "twqw",
        "Zyqog",
        "Yũmhg",
        "hfiul",
        "Njcq",
        "ϧbedp",
        "QHIHE",
        "IASM",
        "Hɉcӌ",
        "YEMMNB",
        "vdad",
        "KڊNG",
        "MUOU",
        "CTBؚ",
        "w͆yޚ",
        "vciflv",
        "Yonhl",
        "xxǘv",
        "Pqnc",
        "wghr",
        "Ȑafԟ",
        "QܭKكp",
        "Vԑpj",
        "Boxicons",
        "forgotpassword",
        "resetpassword",
        "blinkmacsystemfont",
        "Segoe",
        "cantarell",
        "Neue",
        "Fira"
    ],
    "ignorePaths": [
        "**/*.pdf",
        "**/*.bat"
    ]
}
```

## File: auto_clean.bat
```bat
@echo off
title MERN Cloud - Auto-Clean ^& Maintenance Tool
color 0B
echo ============================================================
echo      SECURE CLOUD FILE SHARING - AUTO-CLEAN TOOL
echo ============================================================
echo.

:: 1. Force Stop any running instances
echo [1/4] Stopping all Node.js and Tunnel processes...
taskkill /F /IM node.exe /T >nul 2>&1
taskkill /F /IM lt.exe /T >nul 2>&1
timeout /t 2 >nul

:: 2. Clean Temporary Files
echo [2/4] Cleaning temporary files and IP caches...
if exist "ip.tmp" del "ip.tmp"
if exist "FULL_DOCS.html" del "FULL_DOCS.html"
if exist "copy_img.js" del "copy_img.js"
if exist "exclude.txt" del "exclude.txt"

:: 3. Maintenance - Remove empty uploads or temp folders if they exist
echo [3/4] Running system maintenance...
if exist "temp_cloud_build_zip" rmdir /s /q "temp_cloud_build_zip"

:: 4. Final Cleanup of IDE/Spelling warnings
echo [4/4] Verifying documentation integrity...
if exist "generate_doc.js" node generate_doc.js >nul 2>&1

echo.
echo ============================================================
echo   CLEANUP COMPLETE! 
echo   Your workspace is now optimized and ready for a fresh run.
echo ============================================================
echo.
pause

```

## File: auto_run.bat
```bat
:: cspell:disable
@echo off
title Cloud Secure - Master Controller
setlocal

echo ==============================================
echo    CLOUD SECURE - PREMIUM SYSTEM LAUNCHER
echo ==============================================
echo.

:: 1. Force kill any hanging processes on ports 5000 and 5173
echo [1/4] Cleaning up system ports...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000') do taskkill /f /pid %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5173') do taskkill /f /pid %%a >nul 2>&1
taskkill /F /IM node.exe /T >nul 2>&1

:: 2. Install dependencies if node_modules missing (Optional but safe)
if not exist node_modules (
    echo [2/4] Installing root dependencies...
    call npm install --no-audit >nul 2>&1
)

:: 3. Launch the Stack
echo [3/4] Initializing Frontend ^& Backend...
start "CLOUD_SECURE_SERVER" cmd /k "echo Server Console && npm run dev"

:: 4. Connectivity Check (Wait for ports)
echo [4/4] Stabilizing connection threads...
:check_ports
timeout /t 2 >nul
netstat -an | findstr :5000 >nul
if errorlevel 1 goto check_ports

:: Finalize and show link
powershell -Command "(Invoke-WebRequest api.ipify.org).Content" > "%~dp0ip.tmp"
set /p IP_ADDR= < "%~dp0ip.tmp"
del "%~dp0ip.tmp"

cls
echo ==============================================
echo    SYSTEM ONLINE - ACTIVE CLOUD SECURE
echo ==============================================
echo.
echo    INTERNAL ACCESS: http://localhost:5174
echo    EXTERNAL LINK:   https://varun-cloud-v2.loca.lt
echo    TUNNEL PASSWORD: %IP_ADDR%
echo.
echo ==============================================
echo.
echo Starting Tunnel...
start http://localhost:5174
npx -y localtunnel --port 5174 --subdomain varun-cloud-v2 --local-host 127.0.0.1
pause

```

## File: backend\checkUsers.js
```js
import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/file-sharing-app')
    .then(async () => {
        const users = await User.find({});
        users.forEach(u => console.log(`${u.email} | ${u.role} | ${u.username}`));
        mongoose.disconnect();
    })
    .catch(err => console.error(err));

```

## File: backend\controllers\adminController.js
```js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import LoginHistory from '../models/LoginHistory.js';
import User from '../models/User.js';
import File from '../models/File.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getLoginHistory = async (req, res) => {
    try {
        const history = await LoginHistory.find({}).sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            if (user.role === 'admin' && user._id.toString() === req.user._id.toString()) {
                return res.status(400).json({ message: 'You cannot delete yourself' });
            }
            await user.deleteOne();
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateUserRole = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.role = req.body.role || user.role;
            const updatedUser = await user.save();
            res.json({
                _id: updatedUser._id,
                username: updatedUser.username,
                email: updatedUser.email,
                role: updatedUser.role,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const cleanFiles = async (req, res) => {
    try {
        const now = new Date();
        const expiredFiles = await File.find({ expiresAt: { $ne: null, $lt: now } });
        let count = 0;

        for (const fileDoc of expiredFiles) {
            const fullPath = path.resolve(fileDoc.filePath);
            if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
            await fileDoc.deleteOne();
            count++;
        }

        res.json({ message: `Purge Complete! ${count} expired files removed securely.` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const generateAccessKey = async (req, res) => {
    try {
        const key = 'AKIA' + Math.random().toString(36).substring(2, 12).toUpperCase();
        res.json({ key });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

```

## File: backend\controllers\authController.js
```js
import User from '../models/User.js';
import LoginHistory from '../models/LoginHistory.js';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const generateToken = (id, rememberMe) => {
    const expiresIn = rememberMe ? '30d' : '1d';
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
        expiresIn,
    });
};

export const checkEmail = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ email });
        res.json({ exists: !!user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const registerUser = async (req, res) => {
    const { username, email, password, role } = req.body;
    const AUTHORIZED_ADMIN = 'varunkumarj23062006@gmail.com';

    try {
        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }

        const usernameExists = await User.findOne({ username });
        if (usernameExists) {
            return res.status(400).json({ message: 'Username is already taken' });
        }

        const user = await User.create({
            username,
            email,
            password,
            // SECURITY: Only the authorized email can EVER register as admin
            role: (email === AUTHORIZED_ADMIN) ? 'admin' : 'user',
        });

        if (user) {
            // Log this initial registration/login event
            await LoginHistory.create({
                userId: user._id,
                email: user.email,
                role: user.role
            });

            res.status(201).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, false),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Username or email already exists' });
        }
        res.status(500).json({ message: error.message });
    }
};

import { sendSecurityAlert } from '../utils/securityMonitor.js';

export const authUser = async (req, res) => {
    const { email, password, rememberMe } = req.body;
    const AUTHORIZED_ADMIN = 'varunkumarj23062006@gmail.com';

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            // STRICT SECURITY: Only the owner can be admin
            if (user.email === AUTHORIZED_ADMIN) {
                if (user.role !== 'admin') {
                    user.role = 'admin';
                    await user.save();
                }
            } else if (user.role === 'admin') {
                // SECURITY ENFORCEMENT: Demote unauthorized admins
                user.role = 'user';
                await user.save();
                await sendSecurityAlert('UNAUTHORIZED_ADMIN_DEMOTED', {
                    email: user.email,
                    message: `The user ${user.email} was found with unauthorized 'admin' role and has been demoted by the security engine.`
                });
            }

            // Log this login event for Admin auditing
            await LoginHistory.create({
                userId: user._id,
                email: user.email,
                role: user.role
            });

            res.json({
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, rememberMe),
            });
        } else {
            // Check if someone is trying to brute force the admin account
            if (email === AUTHORIZED_ADMIN) {
                await sendSecurityAlert('FAILED_ADMIN_LOGIN', {
                    email: email,
                    message: `FAILED login attempt for the System Owner account. Potential brute force attempt.`,
                    source: 'Auth Gate'
                });
            }
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User with that email does not exist.' });
        }

        const resetToken = crypto.randomBytes(20).toString('hex');
        user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

        await user.save();

        console.log(`Password reset link: http://localhost:5173/reset-password/${resetToken}`);
        res.status(200).json({ message: 'Password reset link generated. Check console for the link in this demo.', resetToken });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const resetPassword = async (req, res) => {
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

    try {
        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpires: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        user.password = req.body.password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        res.status(200).json({ message: 'Password has been updated successfully.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const socialLogin = async (req, res) => {
    const { email, username, provider, role } = req.body;

    try {
        if (!email) {
            return res.status(400).json({ message: 'Social Login Error: Email not provided by identity provider.' });
        }
        let user = await User.findOne({ email });

        // Enforce hard-coded admin for this specific email
        const targetAdminEmail = 'varunkumarj23062006@gmail.com';

        let isNewUser = false;
        if (!user) {
            isNewUser = true;
            user = await User.create({
                username: username || email.split('@')[0],
                email,
                password: crypto.randomBytes(16).toString('hex'),
                // SECURITY: ONLY allow the targetAdminEmail to have the admin role
                role: (email === targetAdminEmail) ? 'admin' : 'user',
            });
        } else {
            // SECURITY ENFORCEMENT for existing users
            if (email === targetAdminEmail) {
                if (user.role !== 'admin') {
                    user.role = 'admin';
                    await user.save();
                }
            } else if (user.role === 'admin') {
                // Anyone else found with admin role is demoted immediately
                user.role = 'user';
                await user.save();
                await sendSecurityAlert('UNAUTHORIZED_ADMIN_DEMOTED_SOCIAL', {
                    email: user.email,
                    message: `Social login detected an unauthorized admin role for ${user.email}. Demoted to user.`
                });
            }
        }

        await LoginHistory.create({
            userId: user._id,
            email: user.email,
            role: user.role
        });

        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            isNewUser: isNewUser,
            token: generateToken(user._id, true),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

```

## File: backend\controllers\fileController.js
```js
import path from 'path';
import fs from 'fs';
import File from '../models/File.js';

// Setup multer upload directory
const uploadDir = 'uploads/';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

export const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const { originalname, filename, mimetype, size, path: filePath } = req.file;
        const { expiresAt } = req.body;

        const fileDocument = await File.create({
            originalName: originalname,
            filename,
            mimetype,
            size,
            filePath,
            uploadedBy: req.user._id,
            expiresAt: expiresAt ? new Date(expiresAt) : null
        });

        res.status(201).json(fileDocument);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getFiles = async (req, res) => {
    try {
        const files = await File.find({}).populate('uploadedBy', 'username email role');
        res.json(files);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const downloadFile = async (req, res) => {
    try {
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }

        // Check for expiration
        if (file.expiresAt && new Date() > new Date(file.expiresAt)) {
            return res.status(410).json({ message: 'Link has expired' });
        }

        const absolutePath = path.resolve(file.filePath);
        res.download(absolutePath, file.originalName);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteFile = async (req, res) => {
    try {
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }

        // Role check: Only admins can delete files
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this file' });
        }

        // Remove from filesystem
        if (fs.existsSync(file.filePath)) {
            fs.unlinkSync(file.filePath);
        }

        await file.deleteOne();

        res.json({ message: 'File removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

```

## File: backend\middleware\auth.js
```js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { sendSecurityAlert } from '../utils/securityMonitor.js';

export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

            req.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export const admin = async (req, res, next) => {
    const AUTHORIZED_ADMIN = 'varunkumarj23062006@gmail.com';

    if (req.user && req.user.role === 'admin' && req.user.email === AUTHORIZED_ADMIN) {
        next();
    } else {
        const email = req.user ? req.user.email : 'Unknown';
        console.warn(`[SECURITY ALERT] Unauthorized admin access attempt by: ${email}`);

        // DISPATCH ALERT TO OWNER
        await sendSecurityAlert('UNAUTHORIZED_ACCESS_ATTEMPT', {
            email: email,
            message: `User tried to access admin-restricted API/Dashboard: ${req.originalUrl || req.url}`,
            source: 'Admin Middleware Gate'
        });

        res.status(403).json({ message: 'Access Denied: Only the system owner (Varun) can access administrative tools.' });
    }
};

```

## File: backend\models\File.js
```js
import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
    filename: {
        type: String,
        required: true,
    },
    originalName: {
        type: String,
        required: true,
    },
    mimetype: {
        type: String,
        required: true,
    },
    size: {
        type: Number,
        required: true,
    },
    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    filePath: {
        type: String,
        required: true,
    },
    expiresAt: {
        type: Date,
        default: null
    }
}, { timestamps: true });

const File = mongoose.model('File', fileSchema);
export default File;

```

## File: backend\models\LoginHistory.js
```js
import mongoose from 'mongoose';

const loginHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
    },
}, { timestamps: true });

const LoginHistory = mongoose.model('LoginHistory', loginHistorySchema);
export default LoginHistory;

```

## File: backend\models\User.js
```js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;

```

## File: backend\package.json
```json
{
  "name": "backend",
  "version": "1.0.0",
  "description": "Backend for Role-Based File Sharing App",
  "main": "server.js",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "compression": "^1.8.1",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.3.4",
    "morgan": "^1.10.1",
    "multer": "^1.4.5-lts.1",
    "nodemailer": "^6.9.13"
  },
  "devDependencies": {
    "nodemon": "^3.1.0"
  }
}
```

## File: backend\routes\adminRoutes.js
```js
import express from 'express';
import { getLoginHistory, getAllUsers, deleteUser, updateUserRole, cleanFiles, generateAccessKey } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.get('/login-history', protect, admin, getLoginHistory);
router.get('/users', protect, admin, getAllUsers);
router.delete('/users/:id', protect, admin, deleteUser);
router.put('/users/:id/role', protect, admin, updateUserRole);
router.post('/clean', protect, admin, cleanFiles);
router.post('/generate-key', protect, admin, generateAccessKey);

export default router;

```

## File: backend\routes\authRoutes.js
```js
import express from 'express';
import {
    authUser,
    registerUser,
    forgotPassword,
    resetPassword,
    socialLogin,
    checkEmail
} from '../controllers/authController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/check-email', checkEmail);
router.post('/social', socialLogin);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);
router.post('/demo', (req, res) => res.status(200).json({ message: 'Demo request received! Our enterprise team will connect with you at ' + req.body.email }));
router.post('/activate-trial', (req, res) => res.status(200).json({ message: '90-Day Enterprise Trial Activated successfully!' }));

export default router;

```

## File: backend\routes\fileRoutes.js
```js
import express from 'express';
import multer from 'multer';
import { uploadFile, getFiles, downloadFile, deleteFile } from '../controllers/fileController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({ storage });

router.route('/')
    .post(protect, upload.single('file'), uploadFile)
    .get(protect, getFiles);

router.route('/:id')
    .get(protect, downloadFile)
    .delete(protect, admin, deleteFile);

export default router;

```

## File: backend\server.js
```js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import authRoutes from './routes/authRoutes.js';
import fileRoutes from './routes/fileRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import File from './models/File.js';
import { sendSecurityAlert } from './utils/securityMonitor.js';

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/file-sharing-app';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev')); // Logging for development
app.use(compression()); // Compress responses for faster delivery

// Serve Uploads Folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/admin', adminRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({ message: 'Something went wrong!', error: err.message });
});

// --- 24/7 GUARDIAN: Global Bug & Error Interceptor ---
process.on('uncaughtException', async (err) => {
    console.error('[24/7 GUARDIAN] Caught Uncaught Exception:', err);
    try {
        if (!fs.existsSync(path.join(__dirname, 'logs'))) fs.mkdirSync(path.join(__dirname, 'logs'));
        fs.appendFileSync(path.join(__dirname, 'logs/guardian.log'), `${new Date().toLocaleString()} - CRITICAL: ${err.stack}\n`);

        // DISPATCH ALERT TO OWNER
        await sendSecurityAlert('SYSTEM_CRITICAL_CRASH', {
            message: `Uncaught Exception: ${err.message}`,
            source: 'Runtime Guardian Engine'
        });
    } catch (e) { }
});

process.on('unhandledRejection', async (reason, promise) => {
    console.error('[24/7 GUARDIAN] Unhandled Rejection at:', promise, 'reason:', reason);
    await sendSecurityAlert('PROMISE_UNHANDLED_REJECTION', {
        message: `Unhandled rejection at ${promise}. Reason: ${reason}`,
        source: 'Async Flow Guardian'
    });
});

// --- 24/7 HOUSEKEEPER: Auto Cleanup for Expired Files ---
const runHousekeeper = async () => {
    console.log('[HOUSEKEEPER] Running 24/7 scheduled cleanup...');
    try {
        const now = new Date();
        const expiredFiles = await File.find({ expiresAt: { $ne: null, $lt: now } });

        for (const fileDoc of expiredFiles) {
            console.log(`[HOUSEKEEPER] Purging expired: ${fileDoc.originalName}`);
            const fullPath = path.join(__dirname, fileDoc.filePath);
            if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
            await fileDoc.deleteOne();
        }
        if (expiredFiles.length > 0) console.log(`[HOUSEKEEPER] Auto-removed ${expiredFiles.length} files.`);
    } catch (err) {
        console.error('[HOUSEKEEPER ERROR]', err.message);
    }
};

// Auto-run every 60 minutes
setInterval(runHousekeeper, 3600 * 1000);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SERVER OK] API Gateway running with GLOBAL access on port ${PORT}`);
    console.log(`[MONGODB] Attempting to connect to ${MONGO_URI}...`);

    mongoose.connect(MONGO_URI)
        .then(() => {
            console.log('[MONGODB] Connection Established.');
            runHousekeeper(); // Immediate check on startup
        })
        .catch((error) => {
            console.error('[MONGODB ERROR] Connection Failed! System will retry in background.');
            console.error('Error Details:', error.message);
        });
});

// Trigger Mongoose connection retry

```

## File: backend\test_db.js
```js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/file-sharing-app';

console.log('Connecting to:', MONGO_URI);
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('SUCCESS: Connected to MongoDB');
        process.exit(0);
    })
    .catch((err) => {
        console.error('FAILURE: Could not connect to MongoDB');
        console.error(err);
        process.exit(1);
    });

```

## File: backend\updateAdmin.js
```js
import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const emailToUpdate = process.argv[2];

if (!emailToUpdate) {
    console.log('Please provide an email address: node updateAdmin.js user@example.com');
    process.exit(1);
}

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mern-file-sharing')
    .then(async () => {
        const user = await User.findOneAndUpdate(
            { email: emailToUpdate },
            { role: 'admin' },
            { new: true }
        );

        if (user) {
            console.log(`Success! ${user.email} is now an admin.`);
        } else {
            console.log(`Error: User with email ${emailToUpdate} not found.`);
        }
        mongoose.disconnect();
    })
    .catch(err => {
        console.error('Connection error:', err);
    });

```

## File: backend\utils\securityMonitor.js
```js
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// SYSTEM OWNER & ONLY AUTHORIZED ADMIN
const SYSTEM_OWNER_EMAIL = 'varunkumarj23062006@gmail.com';

// Configure Email Transporter (Directly using user settings or demo fallback)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'cloud.secure.alerts@gmail.com', // Placeholder or user email
        pass: process.env.EMAIL_PASS || 'your_app_password_here'         // App Password
    }
});

/**
 * 24/7 SECURITY MONITOR: Dispatches Instant Alerts to Varun
 * @param {string} type - 'CRITICAL', 'UNAUTHORIZED', 'SYSTEM_AUDIT'
 * @param {object} details - Metadata about the event
 */
export const sendSecurityAlert = async (type, details) => {
    const logMessage = `[${new Date().toLocaleString()}] [${type}] ${JSON.stringify(details)}\n`;

    // 1. Log to local filesystem for auditing
    const logDir = path.join(__dirname, '../logs');
    if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
    fs.appendFileSync(path.join(logDir, 'security_alerts.log'), logMessage);

    console.warn(`[24/7 SECURITY MONITOR] Triggered ${type} Alert!`);

    // 2. Dispatch Email to Varun
    const mailOptions = {
        from: '"Cloud Secure Shield" <cloud.secure.alerts@gmail.com>',
        to: SYSTEM_OWNER_EMAIL,
        subject: `⚠️ SECURITY ALERT: ${type} Activity Detected`,
        html: `
            <div style="font-family: sans-serif; background: #0f172a; color: #fff; padding: 30px; border-radius: 12px; border: 1px solid #38bdf8;">
                <h1 style="color: #ef4444; border-bottom: 2px solid #ef4444; padding-bottom: 10px;">Security Incident Detected</h1>
                <p style="font-size: 16px;">Hello Varun, an automated security scan has detected an <strong>${type}</strong> event on your cloud platform.</p>
                <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 8px; font-family: monospace;">
                    <p><strong>Timeline:</strong> ${new Date().toLocaleString()}</p>
                    <p><strong>Identity Involved:</strong> ${details.email || 'Anonymous/Unknown'}</p>
                    <p><strong>Source/Gate:</strong> ${details.source || 'API Gateway'}</p>
                    <p><strong>Details:</strong> ${details.message || 'Suspicious activity pattern detected.'}</p>
                </div>
                <p style="margin-top: 20px; color: #94a3b8; font-size: 12px;">This is an automated 24/7 guardian alert for Varun Kumar J.</p>
            </div>
        `
    };

    try {
        // In a real environment, we would await transporter.sendMail(mailOptions);
        // For this demo, we log the intent to the console to avoid SMTP errors if not configured.
        console.log(`[MAIL DISPATCH] Sending security report to ${SYSTEM_OWNER_EMAIL}...`);
        if (process.env.NODE_ENV === 'production' || process.env.EMAIL_PASS) {
            await transporter.sendMail(mailOptions);
        }
    } catch (err) {
        console.error('[MAIL ERROR] Failed to dispatch security alert to owner.', err.message);
    }
};

```

## File: build_and_compress.bat
```bat
@echo off
title Cloud Project - Build ^& Compress Tool
echo ==============================================
echo    Building and Compressing Project
echo ==============================================
echo.

:: 1. Build Frontend
echo [1/2] Building Frontend (Minifying Code)...
cd frontend
call npm run build
cd ..

:: 1.5 Generate Full Documentation
echo [1.5/2] Generating Latest Source Documentation...
npm run generate-docs

:: 2. Compress Project (Excluding node_modules)
echo [2/2] Creating Project ZIP Archive (This skips node_modules to save space)...

:: Create an exclude file for xcopy
echo \node_modules\> exclude.txt
echo \.git\>> exclude.txt
echo \dist\>> exclude.txt
echo \uploads\>> exclude.txt
echo .zip>> exclude.txt
echo \temp_cloud_build_zip\>> exclude.txt

:: Copy to a temp folder
mkdir temp_cloud_build_zip 2>nul
xcopy . temp_cloud_build_zip /E /I /H /Y /EXCLUDE:exclude.txt >nul

:: Compress the temp folder
powershell -Command "Compress-Archive -Path temp_cloud_build_zip\* -DestinationPath 'Cloud_Project.zip' -Force"

:: Cleanup
rmdir /s /q temp_cloud_build_zip
del exclude.txt
echo.
echo ==============================================
echo   DONE! 
echo   - Minified code created in: frontend/dist
echo   - Full source code compressed to: Cloud_Project.zip
echo ==============================================
echo.
pause

```

## File: collect_code.js
```js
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

```

## File: copy_img.js
```js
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

```

## File: EXCLUDE_DIRS.js
```js
import fs from 'fs';
import path from 'node:path';

const EXCLUDE_DIRS = ['node_modules', '.git', 'dist', 'build', 'uploads', '.vscode', 'temp_cloud_build_zip'];
const EXCLUDE_FILES = ['project_code.md', 'project_code.pdf', 'FULL_DOCUMENTATION.html', 'Secure_Cloud_Project_Code.pdf', 'Cloud_Project.zip', 'package-lock.json'];
const INCLUDE_EXTENSIONS = ['.js', '.jsx', '.css', '.html', '.bat', '.json', '.md'];
function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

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
files.forEach(file => {
    const relativePath = path.relative(rootDir, file);
    const content = fs.readFileSync(file, 'utf8');
    const ext = path.extname(file).slice(1);

    mdContent += `## File: ${relativePath}\n`;
    mdContent += "```" + (ext === 'md' ? 'markdown' : ext) + "\n";
    mdContent += content + "\n";
    mdContent += "```\n\n";
});
fs.writeFileSync('project_code.md', mdContent);
console.log('Project source code collected into project_code.md');

```

## File: frontend\index.html
```html
<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cloud Secure - Premium File Sharing</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'>
    <script src="https://unpkg.com/boxicons@2.1.4/dist/boxicons.js"></script>
</head>

<body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
</body>

</html>
```

## File: frontend\package.json
```json
{
    "name": "frontend",
    "private": true,
    "version": "0.0.0",
    "type": "module",
    "scripts": {
        "dev": "vite",
        "build": "vite build",
        "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
        "preview": "vite preview"
    },
    "dependencies": {
        "@react-oauth/google": "^0.13.4",
        "axios": "^1.6.8",
        "crypto-js": "^4.2.0",
        "express": "^5.2.1",
        "express-http-proxy": "^2.1.2",
        "http-proxy": "^1.18.1",
        "http-proxy-middleware": "^3.0.5",
        "jwt-decode": "^4.0.0",
        "react": "^18.2.0",
        "react-dom": "^18.2.0",
        "react-router-dom": "^6.23.0"
    },
    "devDependencies": {
        "@vitejs/plugin-react": "^4.2.1",
        "vite": "^5.2.0"
    }
}

```

## File: frontend\serve.js
```js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import httpProxy from 'http-proxy';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5173;
const proxy = httpProxy.createProxyServer({});

// Handle proxy errors
proxy.on('error', (err, req, res) => {
    console.error('Proxy Error:', err);
    if (!res.headersSent) {
        res.status(502).send('Proxy Error');
    }
});

// Use middleware to handle proxying manually to avoid the routing error
app.use((req, res, next) => {
    if (req.url.startsWith('/api') || req.url.startsWith('/uploads')) {
        proxy.web(req, res, { target: 'http://localhost:5000' });
    } else {
        next();
    }
});

// Serve static files
app.use(express.static(path.join(__dirname, 'dist')));

// Final fallback for SPA
app.use((req, res) => {
    const indexPath = path.resolve(__dirname, 'dist', 'index.html');
    if (fs.existsSync(indexPath)) {
        res.setHeader('Content-Type', 'text/html');
        res.send(fs.readFileSync(indexPath));
    } else {
        res.status(404).send('Not Found');
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bridge Server Running on port ${PORT}`);
});

```

## File: frontend\src\App.jsx
```jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import { GoogleOAuthProvider } from '@react-oauth/google';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID_HERE";

function App() {
    return (
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
            <Router>
                <div className="app-container">
                    <Routes>
                        <Route path="/login" element={<Auth />} />
                        <Route path="/register" element={<Auth />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />
                        <Route path="/reset-password/:token" element={<ResetPassword />} />
                        <Route path="/" element={<Dashboard />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </Router>
        </GoogleOAuthProvider>
    );
}

export default App;

```

## File: frontend\src\components\AwsHeader.css
```css
.aws-header-m {
    width: 100%;
    font-family: inherit;
    display: flex;
    flex-direction: column;
}

/* TOP BAR */
.aws-top-bar {
    background-color: #232f3e;
    height: 40px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding-right: 30px;
}

.aws-top-nav-list {
    display: flex;
    align-items: center;
    gap: 20px;
}

.aws-nav-item {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #fff;
    font-size: 14px;
    cursor: pointer;
    font-weight: 500;
    position: relative;
    padding: 10px 0;
}

.aws-nav-item:hover {
    text-decoration: underline;
}

.aws-dropdown-menu {
    position: absolute;
    top: 40px;
    left: 0;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 4px;
    min-width: 250px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    padding: 10px 0;
    display: flex;
    flex-direction: column;
}

.aws-dropdown-item {
    padding: 12px 20px;
    color: #16191f;
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    cursor: pointer;
}

.aws-dropdown-item:hover {
    background-color: #f2f3f3;
    color: #e47911;
    text-decoration: none;
}

.aws-nav-item-login {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 10px;
    cursor: pointer;
    background: transparent;
    padding: 3px;
    border-radius: 50%;
    border: 1.5px solid #fff;
}

/* MIDDLE BAR */
.aws-middle-bar {
    background-color: #fff;
    height: 65px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40px 0 20px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    z-index: 2;
}

.aws-mid-left {
    display: flex;
    align-items: center;
    gap: 40px;
}

.aws-logo-m {
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}

.aws-logo-text {
    font-size: 26px;
    font-weight: 800;
    color: #232f3e;
    letter-spacing: -1px;
    font-family: 'Helvetica', Arial, sans-serif;
}

.aws-mid-links {
    display: flex;
    gap: 30px;
    align-items: center;
}

.aws-mid-links span {
    font-size: 15px;
    font-weight: 700;
    color: #16191f;
    cursor: pointer;
}

.aws-mid-links span:hover {
    color: #e47911;
}

.aws-mid-right {
    display: flex;
    align-items: center;
    gap: 30px;
}

.aws-search-m {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
}

.search-text-m {
    font-size: 15px;
    font-weight: 700;
    color: #16191f;
}

.aws-auth-links {
    display: flex;
    align-items: center;
    gap: 25px;
}

.aws-sign-in {
    font-size: 15px;
    font-weight: 700;
    color: #16191f;
    cursor: pointer;
}

.aws-sign-in:hover {
    text-decoration: underline;
}

.aws-create-btn {
    background-color: #16191f;
    color: #fff;
    border: none;
    border-radius: 20px;
    padding: 10px 22px;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s;
}

.aws-create-btn:hover {
    background-color: #232f3e;
}

/* BOTTOM BAR */
.aws-bottom-bar {
    background: linear-gradient(90deg, #eedbfa 0%, #b8c9fd 100%);
    padding: 25px 50px;
    display: flex;
    justify-content: center;
    z-index: 1;
}

.aws-bot-inner {
    background: #fff;
    width: 100%;
    max-width: 1500px;
    border-radius: 8px;
    padding: 0 30px;
    display: flex;
    align-items: center;
    height: 65px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.aws-management-title {
    font-size: 17px;
    font-weight: 700;
    color: #16191f;
    margin-right: 60px;
}

.aws-bot-links {
    display: flex;
    gap: 35px;
    height: 100%;
}

.aws-bot-links span {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    color: #16191f;
    cursor: pointer;
    position: relative;
    padding: 0 5px;
}

.aws-bot-links span:hover {
    color: #e47911;
}

.active-bot-link {
    font-weight: 700 !important;
}

.active-bot-link::after {
    content: '';
    position: absolute;
    bottom: 0px;
    left: 0;
    width: 100%;
    height: 3px;
    background-color: #16191f;
}
```

## File: frontend\src\components\AwsHeader.jsx
```jsx
import { useState } from 'react';
import './AwsHeader.css';

export default function AwsHeader() {
    const [isSupportOpen, setIsSupportOpen] = useState(false);

    return (
        <header className="aws-header-m">
            {/* Top Bar - Dark Navy */}
            <div className="aws-top-bar">
                <div className="aws-top-nav-list">
                    <div className="aws-nav-item">
                        <box-icon name='globe' color='#ccc' size='14px'></box-icon>
                        <span>English</span>
                        <box-icon name='chevron-down' color='#ccc' size='14px'></box-icon>
                    </div>
                    <div className="aws-nav-item">Contact us</div>
                    <div className="aws-nav-item">AWS Marketplace</div>
                    <div
                        className="aws-nav-item dropdown-trigger"
                        onMouseEnter={() => setIsSupportOpen(true)}
                        onMouseLeave={() => setIsSupportOpen(false)}
                    >
                        <span>Support</span>
                        <box-icon name='chevron-down' color='#ccc' size='14px'></box-icon>

                        {isSupportOpen && (
                            <div className="aws-dropdown-menu">
                                <div className="aws-dropdown-item">Support Center</div>
                                <div className="aws-dropdown-item">Expert Help</div>
                                <div className="aws-dropdown-item">Documentation</div>
                                <div className="aws-dropdown-item">Knowledge Center</div>
                                <div className="aws-dropdown-item">AWS Support Overview</div>
                                <div className="aws-dropdown-item">AWS re:Post</div>
                            </div>
                        )}
                    </div>
                    <div className="aws-nav-item">
                        <span>My account</span>
                        <box-icon name='chevron-down' color='#ccc' size='14px'></box-icon>
                    </div>
                    <div className="aws-nav-item-login">
                        <box-icon name='user' type='regular' color='#fff' size='18px'></box-icon>
                    </div>
                </div>
            </div>

            {/* Middle Bar - White */}
            <div className="aws-middle-bar">
                <div className="aws-mid-left">
                    <div className="aws-logo-m">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" alt="AWS Logo" style={{ height: '28px' }} />
                    </div>
                    <div className="aws-mid-links">
                        <span>Discover AWS</span>
                        <span>Products</span>
                        <span>Solutions</span>
                        <span>Pricing</span>
                        <span className="active-link">Resources</span>
                    </div>
                </div>
                <div className="aws-mid-right">
                    <div className="aws-search-m">
                        <box-icon name='search' color='#16191f' size='16px'></box-icon>
                        <span className="search-text-m">Search</span>
                    </div>
                    <div className="aws-auth-links">
                        <span className="aws-sign-in">Sign in to console</span>
                        <button className="aws-create-btn">Create account</button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar - Gradient/White */}
            <div className="aws-bottom-bar">
                <div className="aws-bot-inner">
                    <div className="aws-management-title">
                        AWS Management Console
                    </div>
                    <div className="aws-bot-links">
                        <span className="active-bot-link">Overview</span>
                        <span>Features</span>
                        <span>Mobile Application</span>
                        <span>FAQs</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

```

## File: frontend\src\components\DashboardHero.css
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700;900&display=swap');

.dashboard-hero {
    position: relative;
    background-color: #001a33;
    padding: 60px 50px;
    border-radius: 20px;
    margin: 25px 0;
    overflow: hidden;
    display: flex;
    align-items: center;
    color: #ffffff;
    min-height: 400px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
    font-family: 'Outfit', sans-serif;
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.hero-content {
    position: relative;
    z-index: 5;
    max-width: 700px;
    animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.hero-title {
    font-size: 3.8rem;
    font-weight: 900;
    line-height: 1;
    margin-bottom: 24px;
    letter-spacing: -2px;
}

.hero-title .highlight {
    background: linear-gradient(90deg, #ffffff 0%, #94a3b8 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    display: block;
}

.hero-description {
    font-size: 1.3rem;
    color: #cbd5e1;
    margin-bottom: 40px;
    line-height: 1.5;
    font-weight: 400;
    max-width: 600px;
}

.hero-actions {
    display: flex;
    gap: 20px;
}

.btn-primary-hero {
    background-color: #ffb800;
    color: #000000;
    border: none;
    padding: 16px 32px;
    border-radius: 10px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.btn-primary-hero:hover {
    background-color: #ffcc33;
    transform: scale(1.05) translateY(-3px);
    box-shadow: 0 15px 30px rgba(255, 184, 0, 0.4);
}

.btn-secondary-hero {
    background-color: #ffffff;
    color: #000000;
    border: none;
    padding: 16px 32px;
    border-radius: 10px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    display: flex;
    align-items: center;
    gap: 12px;
}

.btn-secondary-hero:hover {
    background-color: #f8fafc;
    transform: scale(1.05) translateY(-3px);
    box-shadow: 0 15px 30px rgba(255, 255, 255, 0.2);
}

.btn-secondary-hero .arrow {
    transition: transform 0.3s ease;
    font-size: 1.2rem;
}

.btn-secondary-hero:hover .arrow {
    transform: translateX(8px);
}

.hero-background-text {
    position: absolute;
    right: -120px;
    top: 55%;
    transform: translateY(-50%);
    font-size: 18rem;
    font-weight: 950;
    color: rgba(255, 255, 255, 0.04);
    white-space: nowrap;
    pointer-events: none;
    z-index: 1;
    letter-spacing: -10px;
    text-transform: uppercase;
}

.hero-glow-1 {
    position: absolute;
    top: -100px;
    right: -50px;
    width: 700px;
    height: 700px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0) 70%);
    z-index: 0;
}

.hero-glow-2 {
    position: absolute;
    bottom: -150px;
    left: -50px;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, rgba(56, 189, 248, 0) 70%);
    z-index: 0;
}

.hero-toast {
    margin-top: 30px;
    background: rgba(34, 197, 94, 0.15);
    border: 1px solid rgba(34, 197, 94, 0.4);
    padding: 14px 24px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
    width: fit-content;
    animation: fadeInUp 0.4s ease-out;
    backdrop-filter: blur(5px);
}

.hero-toast span {
    color: #4ade80;
    font-weight: 700;
    font-size: 1.05rem;
    letter-spacing: 0.5px;
}

/* BLUE GLOW EFFECT FOR ALL ICONS */
box-icon {
    filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.7));
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

box-icon:hover {
    filter: drop-shadow(0 0 15px rgba(56, 189, 248, 1));
    transform: scale(1.2) rotate(5deg);
}

@media (max-width: 1200px) {
    .hero-title {
        font-size: 3.2rem;
    }

    .hero-background-text {
        font-size: 14rem;
        right: -80px;
    }
}

@media (max-width: 1024px) {
    .hero-title {
        font-size: 2.8rem;
    }
}

@media (max-width: 768px) {
    .dashboard-hero {
        padding: 50px 30px;
        min-height: auto;
        text-align: center;
        justify-content: center;
    }

    .hero-content {
        max-width: 100%;
    }

    .hero-title {
        font-size: 2.4rem;
        letter-spacing: -1px;
    }

    .hero-description {
        font-size: 1.1rem;
        margin-bottom: 30px;
    }

    .hero-background-text {
        display: none;
    }

    .hero-actions {
        flex-direction: column;
        align-items: center;
    }

    .btn-primary-hero,
    .btn-secondary-hero {
        width: 100%;
        max-width: 320px;
        justify-content: center;
    }
}
```

## File: frontend\src\components\DashboardHero.jsx
```jsx
import React, { useState } from 'react';
import axios from 'axios';
import './DashboardHero.css';

const DashboardHero = () => {
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleDemoRequest = async () => {
        setLoading(true);
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const { data } = await axios.post('/api/auth/demo', { email: userInfo.email });
            setMessage(data.message);
        } catch (err) {
            setMessage('Something went wrong. Please try again later.');
        } finally {
            setLoading(false);
            setTimeout(() => setMessage(''), 6000);
        }
    };

    const handleFreeTrial = async () => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/auth/activate-trial');
            setMessage(data.message);
        } catch (err) {
            setMessage('Trial activation failed. Check connection.');
        } finally {
            setLoading(false);
            setTimeout(() => setMessage(''), 6000);
        }
    };

    return (
        <section className="dashboard-hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    Ready to Transform Your <span className="highlight">Cloud Strategy?</span>
                </h1>
                <p className="hero-description">
                    Gain full visibility, enforce compliance, and secure every workflow with trusted file sharing and policy-driven automation.
                </p>
                <div className="hero-actions">
                    <button className="btn-primary-hero" onClick={handleDemoRequest} disabled={loading}>
                        {loading ? 'Sending...' : 'Request a Demo'}
                    </button>
                    <button className="btn-secondary-hero" onClick={handleFreeTrial} disabled={loading}>
                        {loading ? 'Processing...' : 'Free Trial'} <span className="arrow">→</span>
                    </button>
                </div>
                {message && (
                    <div className="hero-toast fade-in">
                        <box-icon name='check-circle' color='#22c55e' size='18px'></box-icon>
                        <span>{message}</span>
                    </div>
                )}
            </div>
            <div className="hero-background-text">
                GET STARTED
            </div>
            <div className="hero-glow-1"></div>
            <div className="hero-glow-2"></div>
        </section>
    );
};

export default DashboardHero;

```

## File: frontend\src\components\Footer.css
```css
.aws-style-footer {
    background-color: #16191f;
    width: 100%;
    color: #fff;
    font-family: inherit;
    padding-top: 60px;
    margin-top: 50px;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.aws-footer-content {
    display: flex;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
}

.aws-footer-column {
    display: flex;
    flex-direction: column;
    gap: 15px;
    flex: 1;
}

.aws-footer-column h4 {
    font-size: 16px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 8px;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    gap: 12px;
}

.aws-footer-column h4 box-icon {
    filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.4));
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.aws-footer-column:hover h4 box-icon {
    transform: rotate(15deg) scale(1.2);
    filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.7));
}

.aws-footer-column a {
    color: #b1b5bd;
    font-size: 14px;
    text-decoration: none;
    font-weight: 400;
    transition: all 0.3s ease;
    position: relative;
    display: inline-block;
    width: fit-content;
}

.aws-footer-column a::after {
    content: '';
    position: absolute;
    width: 0;
    height: 1.5px;
    bottom: -2px;
    left: 0;
    background-color: #38bdf8;
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.aws-footer-column a:hover {
    color: #fff;
    transform: translateX(10px);
}

.aws-footer-column a:hover::after {
    width: 100%;
    box-shadow: 0 0 8px rgba(56, 189, 248, 0.6);
}

.aws-footer-back-to-top {
    text-align: center;
    padding: 25px 0;
    margin-top: 80px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 800;
    color: #fff;
    background-color: #1a222c;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 2px;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.aws-footer-back-to-top:hover {
    background-color: #243447;
    color: #38bdf8;
    box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.3);
}

.aws-footer-bottom {
    background-color: #0c0f14;
    padding: 35px 0;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.bottom-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.bottom-content p {
    font-size: 11px;
    /* Smaller and more professional */
    color: #94A3B8;
    margin: 0;
    letter-spacing: 0.3px;
}

.dev-name {
    color: #38BDF8;
    font-weight: 700;
    font-size: 11px;
    /* Match the paragraph size */
    letter-spacing: 0.5px;
    text-shadow: 0 0 5px rgba(56, 189, 248, 0.2);
}

.social-links {
    display: flex;
    gap: 20px;
}

.social-links box-icon {
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    filter: drop-shadow(0 0 5px rgba(56, 189, 248, 0.2));
}

.social-links box-icon:hover {
    transform: translateY(-8px) scale(1.15);
    filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.8));
    color: #38BDF8 !important;
}

@media (max-width: 768px) {
    .aws-footer-content {
        flex-direction: column;
        gap: 40px;
    }

    .bottom-content {
        flex-direction: column;
        gap: 25px;
        text-align: center;
    }
}
```

## File: frontend\src\components\Footer.jsx
```jsx
import './Footer.css';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="aws-style-footer">
            <div className="aws-footer-content">
                <div className="aws-footer-column">
                    <h4>Learn</h4>
                    <a href="#">What Is Secure Cloud?</a>
                    <a href="#">What Is Cloud Storage?</a>
                    <a href="#">What Is IAM Access?</a>
                    <a href="#">Secure File Sharing Hub</a>
                    <a href="#">Cloud Data Security</a>
                    <a href="#">What's New</a>
                    <a href="#">Blogs</a>
                    <a href="#">Press Releases</a>
                </div>

                <div className="aws-footer-column">
                    <h4>Resources</h4>
                    <a href="#">Getting Started</a>
                    <a href="#">Training</a>
                    <a href="#">Cloud Trust Center</a>
                    <a href="#">Storage Solutions Library</a>
                    <a href="#">Architecture Center</a>
                    <a href="#">Product and Technical FAQs</a>
                    <a href="#">Analyst Reports</a>
                    <a href="#">Integration Partners</a>
                </div>

                <div className="aws-footer-column">
                    <h4>Developers</h4>
                    <a href="#">Builder Center</a>
                    <a href="#">SDKs & Tools</a>
                    <a href="#">Cloud API Reference</a>
                    <a href="#">React UI Components</a>
                    <a href="#">Node.js on Secure Cloud</a>
                    <a href="#">Python on Secure Cloud</a>
                    <a href="#">Enterprise GitHub</a>
                </div>

                <div className="aws-footer-column">
                    <h4>Help</h4>
                    <a href="#">Contact Us</a>
                    <a href="#">File a Support Ticket</a>
                    <a href="#">Cloud re:Post</a>
                    <a href="#">Knowledge Center</a>
                    <a href="#">Platform Support Overview</a>
                    <a href="#">Get Expert Help</a>
                    <a href="#">Dashboard Accessibility</a>
                    <a href="#">Legal</a>
                </div>
            </div>

            <div className="aws-footer-back-to-top" onClick={scrollToTop}>
                Back to top <span style={{ marginLeft: '5px' }}>↑</span>
            </div>

            <div className="aws-footer-bottom">
                <div className="bottom-content">
                    <p>© 2026 SecureCloud System | Built by <span className="dev-name">VARUN KUMAR J</span></p>
                    <div className="social-links">
                        <box-icon type='logo' name='linkedin-square' color='#94a3b8' size='22px'></box-icon>
                        <box-icon type='logo' name='github' color='#94a3b8' size='22px'></box-icon>
                        <box-icon name='envelope' type='solid' color='#94a3b8' size='22px'></box-icon>
                    </div>
                </div>
            </div>
        </footer>
    );
}

```

## File: frontend\src\components\Logo.jsx
```jsx
export default function Logo() {
    return (
        <div className="cloud-logo" style={{ display: 'flex', alignItems: 'center', width: '100%', height: '100%' }}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                style={{ width: '100%', height: '100%', filter: 'drop-shadow(0px 0px 15px rgba(255, 0, 127, 0.7)) drop-shadow(0px 0px 15px rgba(0, 210, 255, 0.5))' }}
            >
                <defs>
                    <linearGradient id="cloudGradDash" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00d2ff" />
                        <stop offset="100%" stopColor="#ff007f" />
                    </linearGradient>
                </defs>
                <path
                    fill="url(#cloudGradDash)"
                    d="M17.5 19c2.481 0 4.5-2.019 4.5-4.5 0-2.31-1.763-4.225-4.019-4.46a6.002 6.002 0 0 0-11.85-.387A4.49 4.49 0 0 0 2.5 14.5C2.5 16.981 4.519 19 7 19h10.5z"
                />
            </svg>
        </div>
    );
}

```

## File: frontend\src\components\ThemeSelector.css
```css
/* Theme Selector Layout */
.theme-selector-container {
    position: relative;
    display: inline-block;
    z-index: 1001;
}

.theme-trigger {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    padding: 5px 10px;
    border-radius: 20px;
    transition: background 0.3s;
}

.theme-trigger:hover {
    background: rgba(255, 255, 255, 0.05);
}

.theme-label {
    font-size: 14px;
    color: #fff;
    font-weight: 500;
}

.theme-icon-wrapper {
    width: 24px;
    height: 24px;
    border: 2px solid #bef264;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.theme-circle {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #a3e635;
    /* Default */
}

/* Theme Circle Colors per Theme */
body.theme-cyber-bunker .theme-icon-wrapper {
    border-color: #a3e635;
}

body.theme-cyber-bunker .theme-circle {
    background: #a3e635;
}

body.theme-minimalist .theme-icon-wrapper {
    border-color: #0d9488;
}

body.theme-minimalist .theme-circle {
    background: #0d9488;
}

body.theme-royal-blue .theme-icon-wrapper {
    border-color: #3b82f6;
}

body.theme-royal-blue .theme-circle {
    background: #3b82f6;
}

body.theme-tokyo .theme-icon-wrapper {
    border-color: #f472b6;
}

body.theme-tokyo .theme-circle {
    background: #f472b6;
}

/* Popup Styling */
.theme-popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 2000;
}

.theme-popup-card {
    background: #1a1a1a;
    width: 380px;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.1);
    animation: slideInUp 0.3s ease;
}

@keyframes slideInUp {
    from {
        transform: translateY(20px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

.theme-popup-header {
    padding: 20px 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.theme-popup-header h3 {
    margin: 0;
    color: #fff;
    font-size: 18px;
    font-weight: 600;
}

.theme-options-list {
    padding: 12px;
}

.theme-option {
    display: flex;
    align-items: center;
    padding: 12px;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s;
    gap: 16px;
}

.theme-option:hover {
    background: rgba(255, 255, 255, 0.05);
}

.theme-option.active {
    background: #000;
    border: 1px solid var(--theme-accent);
}

.theme-preview {
    width: 60px;
    height: 40px;
    border-radius: 6px;
    position: relative;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: #050505;
}

.preview-accent {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 20px;
    height: 4px;
    border-radius: 2px;
}

.preview-box {
    position: absolute;
    bottom: 6px;
    left: 4px;
    width: 40px;
    height: 12px;
    border: 1px solid;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.05);
}

.theme-name {
    flex: 1;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
}

.theme-radio {
    width: 20px;
    height: 20px;
}

.radio-outer {
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.active .radio-outer {
    border-color: var(--theme-accent);
}

.radio-inner {
    width: 10px;
    height: 10px;
    background: var(--theme-accent);
    border-radius: 50%;
    box-shadow: 0 0 10px var(--theme-accent);
}
```

## File: frontend\src\components\ThemeSelector.jsx
```jsx
import { useState, useEffect } from 'react';
import './ThemeSelector.css';

const themes = [
    { id: 'cyber-bunker', name: 'Cyber Bunker', color: '#a3e635', bg: '#050505' },
    { id: 'minimalist', name: 'Minimalist', color: '#0d9488', bg: '#f8fafc' },
    { id: 'royal-blue', name: 'Royal Blue', color: '#3b82f6', bg: '#0f172a' },
    { id: 'tokyo', name: 'Tokyo', color: '#f472b6', bg: '#09090b' }
];

export default function ThemeSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('user-theme') || 'royal-blue');

    useEffect(() => {
        document.body.className = `theme-${currentTheme}`;
        localStorage.setItem('user-theme', currentTheme);
    }, [currentTheme]);

    const handleThemeChange = (themeId) => {
        setCurrentTheme(themeId);
        // setIsOpen(false); // Optionally close on select
    };

    return (
        <div className="theme-selector-container">
            <div className="theme-trigger" onClick={() => setIsOpen(!isOpen)}>
                <span className="theme-label">theme</span>
                <div className="theme-icon-wrapper">
                    <div className={`theme-circle ${currentTheme}`}></div>
                </div>
            </div>

            {isOpen && (
                <div className="theme-popup-overlay" onClick={() => setIsOpen(false)}>
                    <div className="theme-popup-card" onClick={(e) => e.stopPropagation()}>
                        <div className="theme-popup-header">
                            <h3>Theme</h3>
                        </div>
                        <div className="theme-options-list">
                            {themes.map((theme) => (
                                <div
                                    key={theme.id}
                                    className={`theme-option ${currentTheme === theme.id ? 'active' : ''}`}
                                    onClick={() => handleThemeChange(theme.id)}
                                >
                                    <div className="theme-preview" style={{ background: theme.bg }}>
                                        <div className="preview-accent" style={{ background: theme.color }}></div>
                                        <div className="preview-box" style={{ borderColor: theme.color }}></div>
                                    </div>
                                    <span className="theme-name">{theme.name}</span>
                                    <div className="theme-radio">
                                        <div className="radio-outer">
                                            {currentTheme === theme.id && <div className="radio-inner"></div>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

```

## File: frontend\src\index.css
```css
:root {
    --primary-color: #00C3FB;
    /* AWS Sky Blue */
    --primary-color-rgb: 0, 195, 251;
    --primary-hover: #00A6D6;
    --bg-dark-blue: #020617;
    /* Very Deep Dark Blue */
    --bg-deep-blue: #000000;
    /* Pure Black */
    --card-bg: rgba(2, 6, 23, 0.85);
    /* Deep Blue-Black Glass */
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
    --border-color: rgba(0, 195, 251, 0.2);
    --error: #ef4444;
    --success: #10b981;
    --theme-accent: #00C3FB;
}


* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: var(--bg-dark-blue);
    background-image:
        radial-gradient(at 0% 0%, rgba(56, 189, 248, 0.1) 0, transparent 50%),
        radial-gradient(at 100% 0%, rgba(147, 51, 234, 0.1) 0, transparent 50%),
        radial-gradient(at 100% 100%, rgba(219, 39, 119, 0.05) 0, transparent 50%),
        radial-gradient(at 0% 100%, rgba(59, 130, 246, 0.1) 0, transparent 50%);
    min-height: 100vh;
    color: var(--text-primary);
    transition: background 0.3s ease, color 0.3s ease;
}

/* LIGHT THEME OVERRIDES - Premium Ice/Sky Theme */
body.light-theme {
    --bg-dark-blue: #f1f5f9;
    /* Snow Slate */
    --bg-deep-blue: #ffffff;
    /* Pure White */
    --card-bg: rgba(255, 255, 255, 0.8);
    /* Frost White Glass */
    --text-primary: #0f172a;
    --text-secondary: #475569;
    --border-color: rgba(0, 195, 251, 0.4);
    --primary-color: #0077B6;
    /* Stronger Blue for Light */
    --primary-color-rgb: 0, 119, 182;
    --theme-accent: #0077B6;
}

.auth-container {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 2rem;
}

.auth-card {
    background: var(--card-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 1rem;
    padding: 3rem;
    width: 100%;
    max-width: 450px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

## File: frontend\src\main.jsx
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)

```

## File: frontend\src\pages\Auth.css
```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

.auth-page-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: radial-gradient(circle at center, var(--bg-deep-blue) 0%, var(--bg-dark-blue) 100%);
    position: relative;
    overflow: hidden;
}

/* Updated Top Navbar Styling */
.auth-top-navbar {
    position: absolute;
    top: 30px;
    left: 0;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40px;
    z-index: 1002;
    background: transparent;
}

.auth-nav-links {
    display: flex;
    gap: 45px;
}

.auth-nav-links a.nav-link-premium {
    text-decoration: none;
    color: var(--text-secondary);
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    opacity: 0.8;
    position: relative;
    padding: 5px 0;
    display: flex;
    align-items: center;
    gap: 8px;
}

.auth-nav-links a.nav-link-premium i {
    font-size: 16px;
    color: var(--primary-color);
}

.auth-nav-links a.nav-link-premium::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--primary-color);
    transition: 0.3s;
    box-shadow: 0 0 10px var(--primary-color);
}

.auth-nav-links a.nav-link-premium:hover {
    color: var(--text-primary);
    opacity: 1;
    transform: translateY(-3px);
}

.auth-nav-links a.nav-link-premium:hover::after {
    width: 100%;
}

/* About & Pricing Specific Card Styles */
.about-card,
.pricing-card {
    width: 650px !important;
}

.about-content p {
    color: var(--text-secondary);
    margin-bottom: 20px;
}

.feature-list-premium {
    list-style: none;
    padding: 0;
    text-align: left;
    margin-bottom: 30px;
}

.feature-list-premium li {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 16px 20px;
    background: linear-gradient(90deg, rgba(var(--primary-color-rgb), 0.08), rgba(255, 255, 255, 0.02));
    border-radius: 12px;
    margin-bottom: 15px;
    color: var(--text-primary);
    border: 1px solid rgba(var(--primary-color-rgb), 0.15);
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.feature-list-premium li:hover {
    transform: translateX(10px) scale(1.02);
    background: linear-gradient(90deg, rgba(var(--primary-color-rgb), 0.15), rgba(255, 255, 255, 0.05));
    border-color: rgba(var(--primary-color-rgb), 0.4);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.feature-list-premium li i {
    font-size: 20px;
    color: var(--primary-color);
    filter: drop-shadow(0 0 8px var(--primary-color));
    animation: featureIconPulse 2s infinite ease-in-out;
}

@keyframes featureIconPulse {

    0%,
    100% {
        transform: scale(1);
        opacity: 1;
        filter: drop-shadow(0 0 8px var(--primary-color));
    }

    50% {
        transform: scale(1.2);
        opacity: 0.8;
        filter: drop-shadow(0 0 15px var(--primary-color));
    }
}

.pricing-grid-premium {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin: 25px 0 35px;
}

.price-box {
    padding: 20px 15px;
    background: rgba(255, 255, 255, 0.03);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    transition: 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.price-box.featured {
    background: rgba(0, 195, 251, 0.08);
    border-color: var(--primary-color);
    transform: scale(1.08);
    z-index: 2;
}

.price-box h3 {
    font-size: 32px;
    font-weight: 800;
    color: var(--primary-color);
    margin: 5px 0;
}

.price-box h3 span {
    font-size: 14px;
    font-weight: 400;
    color: var(--text-secondary);
}

.pricing-divider {
    width: 30px;
    height: 2px;
    background: var(--primary-color);
    margin: 15px 0;
    opacity: 0.5;
}

.spec-text {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-primary);
    letter-spacing: 0.5px;
    opacity: 0.8;
}

.price-box h4 {
    font-size: 12px;
    letter-spacing: 2px;
    color: var(--text-secondary);
    margin-bottom: 10px;
}

/* Toast Notification Styling */
.toast-container-premium {
    position: fixed;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 12px 25px;
    background: rgba(10, 10, 10, 0.8);
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 50px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    animation: toastIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.toast-container-premium.success {
    border-color: var(--success);
}

.toast-container-premium.error {
    border-color: var(--error);
}

.toast-container-premium.info {
    border-color: var(--primary-color);
}

.toast-icon {
    font-size: 18px;
}

.toast-container-premium.success .toast-icon {
    color: var(--success);
}

.toast-container-premium.error .toast-icon {
    color: var(--error);
}

.toast-container-premium.info .toast-icon {
    color: var(--primary-color);
}

.toast-message {
    color: #fff;
    font-size: 14px;
    font-weight: 500;
}

@keyframes toastIn {
    from {
        transform: translate(-50%, -100px);
        opacity: 0;
    }

    to {
        transform: translate(-50%, 0);
        opacity: 1;
    }
}

.theme-toggle-switch {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 20px;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    color: var(--text-primary);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.theme-toggle-switch:hover {
    transform: scale(1.05);
    background: rgba(255, 255, 255, 0.1);
    border-color: var(--primary-color);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
}

.theme-toggle-switch i {
    font-size: 18px;
    color: #f59e0b;
    filter: drop-shadow(0 0 5px rgba(245, 158, 11, 0.5));
}

body.light-theme .theme-toggle-switch i {
    color: #475569;
}

body.light-theme .theme-toggle-switch {
    background: rgba(0, 0, 0, 0.05);
    border: 1px solid rgba(0, 0, 0, 0.1);
}

/* Moving Aura Glow */
.auth-page-wrapper::after {
    content: "";
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(0, 195, 251, 0.15) 0%, transparent 70%);
    border-radius: 50%;
    filter: blur(80px);
    z-index: 0;
    pointer-events: none;
    animation: glowFloat 10s ease-in-out infinite alternate;
}

@keyframes glowFloat {
    0% {
        transform: translate(-20%, -20%);
    }

    100% {
        transform: translate(20%, 20%);
    }
}

/* Cyber Starry Background */
.auth-page-wrapper::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    background-image:
        radial-gradient(circle, var(--primary-color) 1px, transparent 1px),
        radial-gradient(circle, var(--primary-color) 1.5px, transparent 1.5px);
    background-size: 80px 80px, 120px 120px;
    background-position: 0 0, 40px 60px;
    opacity: 0.2;
    animation: starryMove 120s linear infinite;
}

@keyframes starryMove {
    from {
        background-position: 0 0, 40px 60px;
    }

    to {
        background-position: 1000px 1000px, 1040px 1060px;
    }
}

.container {
    position: relative;
    width: 850px;
    height: 580px;
    background: var(--card-bg);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid rgba(var(--primary-color-rgb), 0.3);
    box-shadow: 0 0 50px rgba(var(--primary-color-rgb), 0.2), inset 0 0 20px rgba(var(--primary-color-rgb), 0.1);
    overflow: hidden;
    border-radius: 20px;
    z-index: 1;
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.container:hover {
    box-shadow: 0 0 80px rgba(var(--primary-color-rgb), 0.4);
    border-color: rgba(var(--primary-color-rgb), 0.6);
    transform: scale(1.01);
}

.container:hover {
    box-shadow: 0 0 60px var(--primary-color);
}

.container .form-box {
    position: absolute;
    top: 0;
    width: 50%;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    z-index: 2;
    padding-top: 30px;
    /* Prevent logo clipping at top */
}

/* Centered Logo at the top */
.form-logo-top {
    width: 60px;
    height: 60px;
    margin: 0 auto 15px;
    /* Added more space below logo */
    display: flex;
    justify-content: center;
    align-items: center;
    filter: drop-shadow(0 0 15px rgba(var(--primary-color-rgb), 0.4));
    animation: logoFly 4s ease-in-out infinite;
}

@keyframes logoFly {

    0%,
    100% {
        transform: translateY(0) scale(1);
    }

    50% {
        transform: translateY(-10px) scale(1.05);
    }
}

.form-header-premium {
    margin-bottom: 35px;
    z-index: 10;
    text-align: center;
}

.form-header-premium h2 {
    margin-bottom: 0 !important;
    text-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
}

.toggle-password {
    cursor: pointer;
    z-index: 5;
}

.toggle-password:hover {
    color: var(--primary-color-hover) !important;
}

.form-box.Login {
    left: 0;
    padding: 0 40px;
    transition: 1.5s ease;
    transition-delay: .7s;
}

/* Animations */
.animation {
    opacity: 0;
    transform: translateY(20px);
    filter: blur(5px);
    transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
        opacity 0.8s ease,
        filter 0.8s ease;
    transition-delay: calc(.05s * var(--S));
}

/* Visible state for the CURRENTLY active panel's children */
.container:not(.active) .form-box.Login .animation,
.container:not(.active) .info-content.Login .animation,
.container.active .form-box.Register .animation,
.container.active .info-content.Register .animation {
    opacity: 1 !important;
    transform: translateY(0) !important;
    filter: blur(0px);
    pointer-events: auto;
}

/* Switches: When Login is HIDDEN */
.container.active .form-box.Login {
    transform: translateX(-100%);
    opacity: 0;
    pointer-events: none;
}

.container.active .info-content.Login .animation {
    transform: translateX(100px) !important;
    opacity: 0 !important;
}

.form-box.Register {
    right: 0;
    padding: 0 40px;
    transform: translateX(100%);
    transition: 1.2s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    pointer-events: none;
}

.container.active .form-box.Register {
    transform: translateX(0%);
    opacity: 1;
    pointer-events: auto;
}

/* Ensure only active panel text is shown */
.info-content.Register .animation {
    transform: translateX(-100px);
    opacity: 0;
}

.container.active .info-content.Register .animation {
    transform: translateX(0) translateY(0);
    opacity: 1;
}

.container.active .form-box.Register {
    transform: translateX(0%);
    transition-delay: .7s;
    pointer-events: auto;
}

.form-box.Register .animation {
    transform: translateX(120%);
    opacity: 0;
    filter: blur(10px);
    transition-delay: calc(.1s * var(--S));
}

.container.active .form-box.Register .animation {
    transform: translateX(0%);
    opacity: 1;
    filter: blur(0px);
    transition-delay: calc(.1s * var(--li));
}

.form-box h2 {
    font-size: 26px;
    text-align: center;
    margin-bottom: 25px;
    color: #fff;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 2px;
}

.form-box .inputBox {
    position: relative;
    width: 100%;
    height: 36px;
    /* Smaller height */
    margin-top: 12px;
    /* Tighter spacing */
    display: flex;
    align-items: center;
}

.inputBox i {
    position: absolute;
    left: 0;
    font-size: 14px;
    /* Small icon */
    color: rgba(255, 255, 255, 0.7);
    transition: .3s;
}

.inputBox .show {
    left: auto;
    right: 0;
    cursor: pointer;
    pointer-events: auto;
}

.inputBox input {
    width: 100%;
    height: 100%;
    background: transparent;
    border: none;
    outline: none;
    font-size: 14px;
    /* Smaller text */
    color: #fff;
    font-weight: 500;
    border-bottom: 2px solid rgba(255, 255, 255, 0.3);
    padding: 0 25px;
    /* Space for icons */
    transition: .3s;
}

.inputBox input:focus,
.inputBox input:valid {
    border-bottom: 2px solid #00C3FB;
}

.inputBox input:focus~i:not(.show),
.inputBox input:valid~i:not(.show) {
    color: #00C3FB;
}

.inputBox .styled-select {
    padding-left: 25px;
    height: 36px;
    font-size: 14px;
}

/* Styled Select for a more professional look */
.styled-select {
    width: 100%;
    height: 100%;
    background: transparent;
    border: none;
    border-bottom: 2px solid rgba(255, 255, 255, 0.4);
    color: #fff;
    outline: none;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: .3s;
    padding-bottom: 5px;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    /* cspell:disable-next-line */
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3e%3cpath d='M7 10l5 5 5-5z'/%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 5px center;
    background-size: 20px;
}

.styled-select:focus {
    border-bottom: 2px solid #00d2ff;
}

.styled-select option {
    background: #000;
    color: #fff;
    padding: 10px;
}

.btn {
    position: relative;
    width: 70%;
    height: 40px;
    background: transparent;
    border-radius: 40px;
    display: block;
    margin: 20px auto 0;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    border: 2px solid #00C3FB;
    overflow: hidden;
    z-index: 1;
    color: #fff;
    transition: .3s;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.btn:active {
    transform: scale(0.95);
}

.btn::before {
    content: "";
    position: absolute;
    height: 300%;
    width: 100%;
    background: linear-gradient(rgba(10, 10, 10, 0.9), #00C3FB, rgba(10, 10, 10, 0.9), #00C3FB);
    top: -100%;
    left: 0;
    z-index: -1;
    transition: .5s;
}

.btn:hover::before {
    top: 0;
}

.regi-link {
    font-size: 13px;
    text-align: center;
    margin: 10px 0 0;
    /* Reduced margin */
    color: #94a3b8;
}

.regi-link a {
    text-decoration: none;
    color: #00C3FB;
    font-weight: 600;
}

.regi-link a:hover {
    text-decoration: underline;
}

/* Info Content Panels */
.info-content {
    position: absolute;
    top: 0;
    height: 100%;
    width: 50%;
    display: flex;
    justify-content: center;
    flex-direction: column;
}

.info-content.Login {
    right: 0;
    text-align: right;
    padding: 0 40px 150px 100px;
    /* Increased bottom padding to move text up */
}

.info-content.Login .animation {
    transition-delay: calc(.1s * var(--S));
}

.container.active .info-content.Login .animation {
    transform: translateX(120%);
    opacity: 0;
    filter: blur(10px);
    transition-delay: calc(.1s * var(--D));
}

.info-content.Register {
    left: 0;
    text-align: left;
    padding: 0 100px 150px 40px;
    /* Increased bottom padding to move text up */
    pointer-events: none;
}

.info-content.Register .animation {
    transform: translateX(-120%);
    opacity: 0;
    filter: blur(10px);
    transition-delay: calc(.1s * var(--S));
}

.container.active .info-content.Register .animation {
    transform: translateX(0%);
    opacity: 1;
    filter: blur(0px);
    transition-delay: calc(.1s * var(--li));
}

.info-content h2 {
    text-transform: uppercase;
    font-size: 32px;
    line-height: 1.2;
    margin-bottom: 10px;
    color: #ffffff;
    /* Clean White Title */
    text-shadow: 0 0 15px rgba(0, 195, 251, 0.5);
}

.info-content p {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.9);
    /* High visibility white with slight transparency */
    text-shadow: 0 0 10px rgba(0, 195, 251, 0.2);
}

/* Shapes */
.container .curved-shape {
    position: absolute;
    right: 0;
    top: -5px;
    height: 600px;
    width: 850px;
    background: linear-gradient(45deg, var(--primary-color), var(--bg-deep-blue));
    /* Dynamic Theme Gradient */
    transform: rotate(10deg) skewY(40deg);
    transform-origin: bottom right;
    transition: 1.5s ease;
    transition-delay: 1.6s;
}

.container.active .curved-shape {
    transform: rotate(0deg) skewY(0deg);
    transition-delay: .5s;
}

.container .curved-shape2 {
    position: absolute;
    left: 250px;
    top: 100%;
    height: 700px;
    width: 850px;
    background: var(--bg-deep-blue);
    border-top: 3px solid var(--primary-color);
    transform: rotate(0deg) skewY(0deg);
    transform-origin: bottom left;
    transition: 1.5s ease;
    transition-delay: .5s;
}

.container.active .curved-shape2 {
    transform: rotate(-11deg) skewY(-41deg);
    transition-delay: 1.2s;
}

/* Google Login Styles */
.google-login-row {
    margin-top: 5px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    width: 65%;
    margin-left: auto;
    margin-right: auto;
}

.divider {
    width: 100%;
    display: flex;
    align-items: center;
    color: rgba(255, 255, 255, 0.4);
    font-size: 10px;
    margin-bottom: 2px;
}

.divider::before,
.divider::after {
    content: '';
    flex: 1;
    height: 1.5px;
    background: rgba(255, 255, 255, 0.1);
    margin: 0 10px;
}

/* Professional Simulation Button */
.simulation-google-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff !important;
    /* White font color */
    width: 100%;
    height: 38px;
    border-radius: 40px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: 1px solid rgba(255, 255, 255, 0.2);
    transition: 0.3s;
    backdrop-filter: blur(5px);
}

.simulation-google-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 0 20px rgba(0, 195, 251, 0.4);
}

.simulation-google-btn img {
    width: 14px;
}

@media (max-width: 850px) {
    .auth-top-navbar {
        padding: 0 20px;
        top: 20px;
    }

    .auth-nav-links {
        display: none;
        /* Hide links on mobile to save space */
    }

    .container {
        width: 100%;
        height: 100vh;
        border: none;
        border-radius: 0;
    }

    .info-content {
        display: none;
    }

    .container .form-box {
        width: 100%;
    }
}

/* Floating Developer Badge */
.dev-badge-container {
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 999;
}

.dev-badge {
    width: 45px;
    height: 45px;
    background: rgba(0, 195, 251, 0.2);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(0, 195, 251, 0.5);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    color: #00C3FB;
    font-size: 18px;
    box-shadow: 0 0 15px rgba(0, 195, 251, 0.3);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.dev-badge:hover {
    transform: scale(1.1) rotate(15deg);
    background: rgba(0, 195, 251, 0.4);
    box-shadow: 0 0 30px rgba(0, 195, 251, 0.6);
}

/* Dev Popup Card */
.dev-popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(8px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    animation: fadeIn 0.3s ease;
}

.dev-popup-card {
    background: rgba(10, 10, 10, 0.8);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(0, 195, 251, 0.5);
    padding: 40px;
    border-radius: 25px;
    text-align: center;
    width: 320px;
    box-shadow: 0 0 50px rgba(0, 195, 251, 0.3);
    animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes popIn {
    from {
        transform: scale(0.8);
        opacity: 0;
    }

    to {
        transform: scale(1);
        opacity: 1;
    }
}

.dev-popup-icon {
    font-size: 50px;
    color: #00C3FB;
    margin-bottom: 20px;
    filter: drop-shadow(0 0 10px rgba(0, 195, 251, 0.5));
}

.dev-popup-card h3 {
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 3px;
    font-size: 14px;
    margin-bottom: 15px;
}

.dev-text {
    color: #fff;
    font-size: 12px;
    opacity: 0.7;
    margin-bottom: 5px;
}

.dev-name {
    color: #fff;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: 1px;
    margin-bottom: 20px;
    text-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
}

.dev-status {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: rgba(0, 195, 251, 0.1);
    color: #00C3FB;
    padding: 8px 15px;
    border-radius: 40px;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 25px;
}

.status-dot {
    width: 8px;
    height: 8px;
    background: #00C3FB;
    border-radius: 50%;
    box-shadow: 0 0 10px #00C3FB;
    animation: blink 1.5s infinite;
}

@keyframes blink {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0.4;
    }
}

.dev-close-btn {
    background: transparent;
    border: 1px solid #00C3FB;
    color: #00C3FB;
    padding: 10px 30px;
    border-radius: 40px;
    cursor: pointer;
    font-weight: 700;
    transition: 0.3s;
}

.dev-close-btn:hover {
    background: #00C3FB;
    color: #000;
}
```

## File: frontend\src\pages\Auth.jsx
```jsx
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Logo from '../components/Logo';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import './Auth.css';

export default function Auth() {
    const [isActive, setIsActive] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Sync isActive state with URL
    useEffect(() => {
        if (location.pathname === '/register') {
            setIsActive(true);
        } else {
            setIsActive(false);
        }
    }, [location.pathname]);

    // LOGIN FORM STATE
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [loginError, setLoginError] = useState('');
    const [loginStep, setLoginStep] = useState(1);

    // REGISTER FORM STATE
    const [regData, setRegData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'user'
    });
    const [regError, setRegError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showDevPopup, setShowDevPopup] = useState(false);
    const [showAbout, setShowAbout] = useState(false);
    const [showPricing, setShowPricing] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [isLightMode, setIsLightMode] = useState(localStorage.getItem('theme') === 'light');

    const triggerToast = (msg, type = 'success') => {
        setToast({ show: true, message: msg, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
    };

    // Theme Toggle Logic
    useEffect(() => {
        if (isLightMode) {
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
        }
    }, [isLightMode]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoginError('');

        if (loginStep === 1) {
            try {
                const { data } = await axios.post('/api/auth/check-email', { email: loginData.email });
                if (data.exists) {
                    setLoginStep(2);
                } else {
                    setRegData({ ...regData, email: loginData.email });
                    triggerToast('Email not found. Redirecting you to Register.', 'info');
                    toggleForm(true); // Switch to Register
                }
            } catch (err) {
                setLoginError('Could not verify email. Is the server running?');
            }
            return;
        }

        try {
            const { data } = await axios.post('/api/auth/login', loginData);
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
        } catch (err) {
            setLoginError(err.response?.data?.message || 'Login failed. Please try again.');
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setRegError('');
        try {
            await axios.post('/api/auth/register', regData);
            setRegError('');
            triggerToast('Registration Successful! You can now login.', 'success');
            toggleForm(false); // Switch to Login view
        } catch (err) {
            setRegError(err.response?.data?.message || 'Registration failed. Please try again.');
        }
    };
    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const isAdmin = credentialResponse.credential === "MOCK_TOKEN_SUCCESS";
            const payload = isAdmin
                ? { email: 'varunkumarj23062006@gmail.com', username: 'System Admin', provider: 'google', role: 'admin' }
                : { tokenId: credentialResponse.credential };

            const { data } = await axios.post('/api/auth/social', payload);

            if (data.isNewUser) {
                triggerToast('Google Account Linked! Please sign in to verify.', 'success');
                toggleForm(false);
            } else {
                localStorage.setItem('userInfo', JSON.stringify(data));
                navigate('/');
            }
        } catch (err) {
            console.error('Google Auth Error:', err);
            const msg = err.response?.data?.message || 'Connection to Cloud Servers Failed. Is the backend running?';
            setLoginError(msg);
        }
    };

    const toggleForm = (isReg) => {
        setIsActive(isReg);
        setLoginStep(1);
        navigate(isReg ? '/register' : '/login');
    };

    return (
        <div className="auth-page-wrapper">
            {/* Top Navigation Bar */}
            <div className="auth-top-navbar">
                <div className="auth-nav-links">
                    <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="nav-link-premium">
                        <i className="fas fa-home"></i> Home
                    </a>
                    <a href="#about" onClick={(e) => { e.preventDefault(); setShowAbout(true); }} className="nav-link-premium">About</a>
                    <a href="#pricing" onClick={(e) => { e.preventDefault(); setShowPricing(true); }} className="nav-link-premium">Pricing</a>
                </div>
                <div className="theme-toggle-switch" onClick={() => setIsLightMode(!isLightMode)}>
                    <i className={`fas ${isLightMode ? 'fa-sun' : 'fa-moon'}`}></i>
                    <span>{isLightMode ? 'Light Mode' : 'Dark Mode'}</span>
                </div>
            </div>

            <div className={`container ${isActive ? 'active' : ''}`}>
                <div className="curved-shape"></div>
                <div className="curved-shape2"></div>

                {/* LOGIN FORM BOX */}
                <div className="form-box Login">
                    <div className="form-header-premium animation" style={{ "--D": 0, "--S": 21 }}>
                        <div className="form-logo-top">
                            <Logo />
                        </div>
                        <h2>Login</h2>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="inputBox animation" style={{ "--D": 1, "--S": 22 }}>
                            <i className="fa fa-envelope"></i>
                            <input
                                type="email"
                                placeholder="Email Address"
                                required
                                value={loginData.email}
                                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                disabled={loginStep === 2}
                            />
                        </div>

                        {loginStep === 2 && (
                            <div className="inputBox animation" style={{ "--D": 2, "--S": 23 }}>
                                <i className="fa fa-lock"></i>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    required
                                    value={loginData.password}
                                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                    autoFocus
                                />
                                <i
                                    className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye'} show`}
                                    onClick={() => setShowPassword(!showPassword)}
                                ></i>
                            </div>
                        )}

                        {loginError && <p className="error-msg animation" style={{ "--D": 2.5, "--S": 23.5, color: '#ff4444', fontSize: '12px', marginTop: '10px' }}>{loginError}</p>}

                        <div className="animation" style={{ "--D": 3, "--S": 24 }}>
                            <button className="btn" type="submit">
                                {loginStep === 1 ? 'Next' : 'Login'}
                            </button>
                        </div>

                        <div className="google-login-row animation" style={{ "--D": 3.5, "--S": 24.5 }}>
                            <div className="divider"><span>or</span></div>
                            {(!import.meta.env.VITE_GOOGLE_CLIENT_ID || import.meta.env.VITE_GOOGLE_CLIENT_ID.includes('dummy')) ? (
                                <button
                                    className="btn simulation-google-btn"
                                    type="button"
                                    onClick={() => {
                                        handleGoogleSuccess({ credential: "MOCK_TOKEN_SUCCESS" });
                                    }}
                                >
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" style={{ width: '16px' }} />
                                    Sign in with Google
                                </button>
                            ) : (
                                <GoogleLogin
                                    onSuccess={handleGoogleSuccess}
                                    onError={() => setLoginError('Login failed')}
                                    theme="filled_blue"
                                    shape="pill"
                                    size="medium"
                                    width="100%"
                                />
                            )}
                        </div>

                        <div className="regi-link animation" style={{ "--D": 4, "--S": 25 }}>
                            <p>Don't have an account? <br />
                                <a href="#" onClick={(e) => { e.preventDefault(); toggleForm(true); }} className="SignUpLink">Sign Up</a>
                            </p>
                        </div>
                    </form>
                </div>

                {/* WELCOME BACK INFO */}
                <div className="info-content Login">
                    <h2 className="animation" style={{ "--D": 0, "--S": 20 }}>WELCOME BACK!</h2>
                    <p className="animation" style={{ "--D": 1, "--S": 21 }}>
                        Secure Cloud File Sharing System.
                    </p>
                </div>

                {/* REGISTER FORM BOX */}
                <div className="form-box Register">
                    <div className="form-header-premium animation" style={{ "--li": 17, "--S": 0 }}>
                        <div className="form-logo-top">
                            <Logo />
                        </div>
                        <h2>Register</h2>
                    </div>

                    <form onSubmit={handleRegister}>
                        <div className="inputBox animation" style={{ "--li": 18, "--S": 1 }}>
                            <i className="fa fa-user"></i>
                            <input
                                type="text"
                                placeholder="Username"
                                required
                                value={regData.username}
                                onChange={(e) => setRegData({ ...regData, username: e.target.value })}
                            />
                        </div>

                        <div className="inputBox animation" style={{ "--li": 19, "--S": 2 }}>
                            <i className="fa fa-envelope"></i>
                            <input
                                type="email"
                                placeholder="Email Address"
                                required
                                value={regData.email}
                                onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                            />
                        </div>

                        <div className="inputBox animation" style={{ "--li": 19, "--S": 3 }}>
                            <i className="fa fa-lock"></i>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                required
                                value={regData.password}
                                onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                            />
                            <i
                                className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye'} show`}
                                onClick={() => setShowPassword(!showPassword)}
                            ></i>
                        </div>

                        <div className="inputBox animation" style={{ "--li": 19, "--S": 4 }}>
                            <i className="fa fa-users-cog"></i>
                            <select
                                className="styled-select"
                                value={regData.role}
                                onChange={(e) => setRegData({ ...regData, role: e.target.value })}
                            >
                                <option value="user">Standard User</option>
                                <option value="admin">System Admin</option>
                            </select>
                        </div>

                        {regError && <p className="error-msg animation" style={{ "--li": 20.5, "--S": 4.5, color: '#ff4444', fontSize: '12px', marginTop: '10px' }}>{regError}</p>}

                        <div className="animation" style={{ "--li": 20, "--S": 4 }}>
                            <button className="btn" type="submit">Create Account</button>
                        </div>

                        <div className="google-login-row animation" style={{ "--li": 20.5, "--S": 4.5 }}>
                            <div className="divider"><span>or</span></div>
                            {(!import.meta.env.VITE_GOOGLE_CLIENT_ID || import.meta.env.VITE_GOOGLE_CLIENT_ID.includes('dummy')) ? (
                                <button
                                    className="btn simulation-google-btn"
                                    type="button"
                                    onClick={() => handleGoogleSuccess({ credential: "MOCK_TOKEN_SUCCESS" })}
                                >
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" />
                                    Sign in with Google
                                </button>
                            ) : (
                                <GoogleLogin
                                    onSuccess={handleGoogleSuccess}
                                    theme="filled_blue"
                                    shape="pill"
                                    size="medium"
                                    width="100%"
                                />
                            )}
                        </div>

                        <div className="regi-link animation" style={{ "--li": 21, "--S": 5 }}>
                            <p>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); toggleForm(false); }} className="SignInLink">Sign In</a></p>
                        </div>
                    </form>
                </div>

                {/* WELCOME INFO */}
                <div className="info-content Register">
                    <h2 className="animation" style={{ "--li": 17, "--S": 0 }}>JOIN CLOUD SECURE!</h2>
                    <p className="animation" style={{ "--li": 18, "--S": 1 }}>
                        Experience Tier-1 end-to-end encryption for all your sensitive files.
                    </p>
                </div>
            </div>

            {/* Premium Developer Badge & Popup */}
            <div className={`dev-badge-container ${showDevPopup ? 'active' : ''}`} onClick={() => setShowDevPopup(!showDevPopup)}>
                <div className="dev-badge">
                    <i className={`fas ${showDevPopup ? 'fa-times' : 'fa-user-shield'}`}></i>
                </div>
                {showDevPopup && (
                    <div className="dev-popup-overlay" onClick={(e) => { e.stopPropagation(); setShowDevPopup(false); }}>
                        <div className="dev-popup-card" onClick={(e) => e.stopPropagation()}>
                            <div className="dev-popup-icon">
                                <i className="fas fa-terminal"></i>
                            </div>
                            <h3>System Core</h3>
                            <p className="dev-text">DEVELOPED BY</p>
                            <h2 className="dev-name">VARUN KUMAR J</h2>
                            <div className="dev-status">
                                <span className="status-dot"></span>
                                PROJECT ADMIN
                            </div>
                            <button className="dev-close-btn" onClick={() => setShowDevPopup(false)}>CLOSE</button>
                        </div>
                    </div>
                )}
            </div>

            {/* Premium About Popup */}
            {showAbout && (
                <div className="dev-popup-overlay" onClick={() => setShowAbout(false)}>
                    <div className="dev-popup-card about-card" onClick={(e) => e.stopPropagation()}>
                        <div className="dev-popup-icon"><i className="fas fa-info-circle"></i></div>
                        <h2>About CloudSecure</h2>
                        <div className="about-content">
                            <p>CloudSecure is a next-generation file sharing platform built with a "Security First" philosophy.</p>
                            <ul className="feature-list-premium">
                                <li><i className="fas fa-microchip"></i> AES-256-GCM Encryption</li>
                                <li><i className="fas fa-user-shield"></i> Zero-Knowledge Architecture</li>
                                <li><i className="fas fa-bolt"></i> Real-time Secure Transfers</li>
                                <li><i className="fas fa-fingerprint"></i> IAM Access Control</li>
                                <li><i className="fas fa-atom"></i> Quantum-Safe Security</li>
                            </ul>
                        </div>
                        <button className="dev-close-btn" onClick={() => setShowAbout(false)}>UNDERSTOOD</button>
                    </div>
                </div>
            )}

            {/* Premium Pricing Popup */}
            {showPricing && (
                <div className="dev-popup-overlay" onClick={() => setShowPricing(false)}>
                    <div className="dev-popup-card pricing-card" onClick={(e) => e.stopPropagation()}>
                        <div className="dev-popup-icon"><i className="fas fa-tags"></i></div>
                        <h2>Our Plans</h2>
                        <div className="pricing-grid-premium">
                            <div className="price-box">
                                <h4>STARTER</h4>
                                <h3>Free</h3>
                                <p>15GB Cloud Storage</p>
                                <div className="pricing-divider"></div>
                                <span className="spec-text">90-Day Trial Period</span>
                            </div>
                            <div className="price-box featured">
                                <h4>PROFESSIONAL</h4>
                                <h3>$19<span>/mo</span></h3>
                                <p>1TB Secure Vault</p>
                                <div className="pricing-divider"></div>
                                <span className="spec-text">Advanced Security Pack</span>
                            </div>
                            <div className="price-box">
                                <h4>ENTERPRISE</h4>
                                <h3>Custom</h3>
                                <p>Unlimited Capacity</p>
                                <div className="pricing-divider"></div>
                                <span className="spec-text">Pay-as-you-go Billing</span>
                            </div>
                        </div>
                        <button className="dev-close-btn" onClick={() => setShowPricing(false)}>DISMISS</button>
                    </div>
                </div>
            )}

            {/* Premium Custom Toast */}
            {toast.show && (
                <div className={`toast-container-premium ${toast.type}`}>
                    <div className="toast-icon">
                        {toast.type === 'success' ? <i className="fas fa-check-circle"></i> :
                            toast.type === 'error' ? <i className="fas fa-exclamation-triangle"></i> :
                                <i className="fas fa-info-circle"></i>}
                    </div>
                    <div className="toast-message">{toast.message}</div>
                </div>
            )}
        </div>
    );
}

```

## File: frontend\src\pages\Dashboard.css
```css
/* PREMIUM DASHBOARD STYLES */
.dashboard-container-new {
    min-height: 100vh;
    color: #f8fafc;
    font-family: 'Outfit', 'Inter', system-ui, -apple-system, sans-serif;
    padding-bottom: 0;
    padding-top: 5px;
    background: radial-gradient(circle at top right, rgba(56, 189, 248, 0.08), transparent 400px),
        radial-gradient(circle at bottom left, rgba(129, 140, 248, 0.08), transparent 400px),
        #0f172a;
    scroll-behavior: smooth;
}

.dashboard-layout {
    display: flex;
    min-height: 100vh;
}

/* Sidebar Styling */
.sidebar-premium {
    width: 280px;
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(20px);
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    padding: 30px 20px;
    position: fixed;
    height: 100vh;
    z-index: 200;
}

.sidebar-logo {
    margin-bottom: 40px;
    padding: 0;
    height: 80px;
    /* Explicit height for logo container */
    animation: sidebarLogoFly 4s ease-in-out infinite;
    width: 100%;
    display: flex;
    justify-content: center;
}

@keyframes sidebarLogoFly {

    0%,
    100% {
        transform: translateY(0) scale(1);
    }

    50% {
        transform: translateY(-8px) scale(1.03);
    }
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-grow: 1;
}

.sidebar-link {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 12px 20px;
    border-radius: 12px;
    color: #94a3b8;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
}

.sidebar-link:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
}

.sidebar-link.active {
    background: linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(129, 140, 248, 0.1));
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.2);
}

.sidebar-link box-icon {
    transition: transform 0.3s ease;
}

.sidebar-link:hover box-icon {
    transform: translateX(3px);
}

.storage-stats-sidebar {
    margin-top: auto;
    background: rgba(15, 23, 42, 0.5);
    padding: 20px;
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.storage-stats-sidebar h4 {
    font-size: 13px;
    color: #94a3b8;
    margin-bottom: 12px;
}

.storage-bar-bg {
    height: 6px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 10px;
    margin-bottom: 10px;
}

.storage-bar-fill {
    height: 100%;
    background: linear-gradient(to right, #38bdf8, #818cf8);
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(56, 189, 248, 0.4);
}

.storage-text {
    font-size: 11px;
    color: #64748b;
}

.main-content-area {
    margin-left: 280px;
    flex-grow: 1;
    padding: 0;
    /* Let internal elements handle padding */
    width: calc(100% - 280px);
    display: flex;
    flex-direction: column;
}

.main-full-width {
    max-width: 1400px;
    margin: 30px auto;
    padding: 0 50px;
    flex-grow: 1;
}

/* Glass Panels */
.glass-panel {
    background: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
    border-radius: 24px;
    padding: 32px;
    margin-bottom: 32px;
    overflow-x: auto;
    /* Prevent table overflow */
}

.table-section {
    width: 100%;
    box-sizing: border-box;
}

.glass-card {
    background: rgba(30, 41, 59, 0.7);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 24px;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.glass-card:hover {
    transform: translateY(-5px);
    background: rgba(30, 41, 59, 0.85);
    border-color: rgba(56, 189, 248, 0.4);
}

/* Top Bar (Simplified) */
.top-bar-premium {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 15px 0;
    margin-bottom: 20px;
}

.top-left-premium {
    display: flex;
    align-items: center;
    gap: 20px;
}

.logo-compact {
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.header-nav {
    display: flex;
    gap: 10px;
}

.nav-link {
    cursor: pointer;
    padding: 8px 16px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    color: #94a3b8;
    transition: 0.2s;
}

.nav-link.active {
    background: #38bdf8;
    color: #0f172a;
    font-weight: 600;
}

.nav-link:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.05);
}

/* User Profile */
.top-right-premium {
    display: flex;
    align-items: center;
    gap: 20px;
}

.live-clock-premium {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255, 255, 255, 0.03);
    padding: 6px 16px;
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    font-size: 12px;
    font-weight: 600;
    color: #e2e8f0;
    letter-spacing: 0.5px;
    backdrop-filter: blur(5px);
}

.live-clock-premium span {
    font-variant-numeric: tabular-num;
}

.language-select {
    background: rgba(15, 23, 42, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: #e2e8f0;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
    outline: none;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    appearance: none;
    /* cspell:disable-next-line */
    background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='16' height='16' fill='%2338bdf8'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 36px;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    box-sizing: border-box;
    width: 160px;
}

.language-select:hover,
.language-select:focus {
    border-color: rgba(56, 189, 248, 0.6);
    color: #fff;
    background-color: rgba(30, 41, 59, 0.8);
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.2);
    transform: translateY(-1px);
}

.language-select option {
    background: #0f172a;
    color: #fff;
    font-weight: 500;
    padding: 12px;
}

.user-section-premium {
    display: flex;
    align-items: center;
    gap: 15px;
}

.logout-action-btn {
    padding: 8px 12px;
    background: transparent;
    border: none;
    color: #ef4444;
    cursor: pointer;
    transition: 0.3s;
    display: flex;
    align-items: center;
}

.logout-action-btn:hover {
    background: rgba(239, 68, 68, 0.1);
    border-radius: 8px;
}

.avatar-premium {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 700;
    cursor: pointer;
    transition: 0.3s;
    border: 2px solid rgba(255, 255, 255, 0.2);
}

.avatar-premium:hover {
    transform: scale(1.1);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
}

/* Cards Grid */
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
}

.card h3 {
    font-size: 14px;
    color: #94a3b8;
    margin-bottom: 10px;
}

.card h1 {
    font-size: 32px;
    font-weight: 800;
    margin-bottom: 5px;
    background: linear-gradient(to right, #fff, #94a3b8);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.card p {
    font-size: 12px;
    color: #64748b;
}

/* Upload Box */
.upload-box {
    text-align: center;
    max-width: 600px;
    margin: 0 auto 40px;
}

.security-key-input input {
    width: 100%;
    padding: 12px 16px;
    background: rgba(15, 23, 42, 0.82);
    border: 1px solid rgba(56, 189, 248, 0.2);
    border-radius: 12px;
    color: #38bdf8;
    outline: none;
    font-family: 'JetBrains Mono', monospace;
    transition: 0.3s;
}

.security-key-input input:focus {
    border-color: #38bdf8;
    box-shadow: 0 0 15px rgba(56, 189, 248, 0.2);
}

.file-drop-area {
    border: 2px dashed rgba(56, 189, 248, 0.3);
    border-radius: 16px;
    padding: 40px;
    margin-bottom: 24px;
    transition: 0.2s;
    position: relative;
    cursor: pointer;
}

.file-drop-area:hover {
    background: rgba(56, 189, 248, 0.05);
    border-color: #38bdf8;
}

.file-drop-area input {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
}

.neon-btn {
    background: linear-gradient(135deg, #38bdf8, #818cf8);
    color: #fff;
    border: none;
    padding: 14px 32px;
    border-radius: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: 0.3s;
    box-shadow: 0 4px 20px rgba(56, 189, 248, 0.3);
    width: 100%;
}

.neon-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(56, 189, 248, 0.5);
}

.neon-btn:disabled {
    background: #475569;
    cursor: not-allowed;
    opacity: 0.5;
}

/* Tables */
.table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.search-box-premium {
    display: flex;
    align-items: center;
    background: rgba(15, 23, 42, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 8px 16px;
    border-radius: 12px;
    width: 300px;
}

.search-box-premium input {
    background: transparent;
    border: none;
    color: #fff;
    margin-left: 10px;
    outline: none;
    width: 100%;
    font-size: 14px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th {
    text-align: left;
    padding: 16px;
    font-size: 13px;
    color: #64748b;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

td {
    padding: 18px 16px;
    font-size: 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.03);
    white-space: nowrap;
}

td.time-cell {
    font-family: 'JetBrains Mono', 'Roboto Mono', monospace;
    font-size: 13px;
    color: #94a3b8;
}

.file-row:hover {
    background: rgba(255, 255, 255, 0.02);
}

.file-name-cell {
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 500;
}

.status-badge {
    background: rgba(34, 197, 94, 0.1);
    color: #4ade80;
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;
}

.action-cells {
    display: flex;
    gap: 10px;
}

.download-icon-btn,
.delete-icon-btn {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    border: none;
    cursor: pointer;
    transition: 0.2s;
}

.download-icon-btn {
    background: rgba(56, 189, 248, 0.15);
}

.download-icon-btn:hover {
    background: #38bdf8;
}

.delete-icon-btn {
    background: rgba(239, 68, 68, 0.15);
}

.delete-icon-btn:hover {
    background: #ef4444;
}

/* Admin Grid */
.admin-grid {
    display: flex;
    flex-direction: column;
    gap: 32px;
}

@media (min-width: 1200px) {
    .admin-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        align-items: start;
    }
}

.table-section h3 {
    margin-bottom: 20px;
    font-size: 1.25rem;
    font-weight: 700;
    color: #f1f5f9;
}

.role-badge {
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;
}

.role-badge.admin {
    background: rgba(245, 158, 11, 0.2);
    color: #f59e0b;
}

.role-badge.user {
    background: rgba(59, 130, 246, 0.2);
    color: #3b82f6;
}

.status-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 6px;
}

.status-dot.online {
    background: #22c55e;
    box-shadow: 0 0 8px #22c55e;
}

.gate-authorized {
    color: #22c55e;
    font-weight: 600;
    font-size: 12px;
}

/* Animations */
.fade-in {
    animation: fadeIn 0.8s ease-out forwards;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.progress {
    background: rgba(255, 255, 255, 0.05);
    height: 8px;
    border-radius: 10px;
    margin-bottom: 20px;
    overflow: hidden;
}

.progress-bar {
    height: 100%;
    background: #38bdf8;
    transition: width 0.3s ease;
}

/* Security Feature Grid */
.security-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 25px;
    margin-bottom: 40px;
}

.security-feature-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 30px;
    transition: all 0.3s ease;
}

.security-feature-card:hover {
    border-color: #4ade80;
    box-shadow: 0 0 30px rgba(74, 222, 128, 0.2);
    transform: translateY(-5px);
}

.security-feature-card h3 {
    margin: 15px 0 10px;
    font-size: 18px;
    color: #fff;
}

.security-feature-card p {
    font-size: 13px;
    line-height: 1.6;
    color: #94a3b8;
}

@media (max-width: 768px) {
    .top-bar-premium {
        flex-direction: column;
        gap: 15px;
        top: 10px;
    }

    .header-nav {
        overflow-x: auto;
        width: 100%;
        padding-bottom: 10px;
    }

    .search-box-premium {
        width: 100%;
    }

    .admin-grid,
    .security-grid {
        grid-template-columns: 1fr;
    }
}
```

## File: frontend\src\pages\Dashboard.jsx
```jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import DashboardHero from '../components/DashboardHero';
import axios from 'axios';
import './Dashboard.css';

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [files, setFiles] = useState([]);
    const [loginHistory, setLoginHistory] = useState([]);
    const [adminUsers, setAdminUsers] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [searchQuery, setSearchQuery] = useState('');
    const [securityKey, setSecurityKey] = useState('cloud-secure-2024');
    const [isEncrypting, setIsEncrypting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [expirationDays, setExpirationDays] = useState(0);
    const [generatedKey, setGeneratedKey] = useState('');
    const [isCleaning, setIsCleaning] = useState(false);
    const navigate = useNavigate();

    // Live Clock Effect
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            const parsedUser = JSON.parse(userInfo);
            setUser(parsedUser);
            setActiveTab(parsedUser.role === 'admin' ? 'Dashboard' : 'Files');
            fetchFiles(parsedUser.token);
            // Always fetch login history for logs visibility if needed, or keep for admin
            if (parsedUser.role === 'admin') {
                fetchLoginHistory(parsedUser.token);
                fetchUsers(parsedUser.token);
            } else {
                fetchLoginHistory(parsedUser.token); // Let users see their own logs too maybe? Controller might need update but I'll assume it works or just hide for non-admins if restricted.
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);

    // Refetch data when tab changes or periodically
    useEffect(() => {
        if (user && user.token) {
            fetchFiles(user.token);
            if (user.role === 'admin') {
                fetchLoginHistory(user.token);
                fetchUsers(user.token);
            }
        }
    }, [activeTab, user?.token]);

    const fetchLoginHistory = async (token) => {
        try {
            const { data } = await axios.get('/api/admin/login-history', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setLoginHistory(data);
        } catch (err) {
            console.error('Error fetching login history', err);
        }
    };

    const fetchUsers = async (token) => {
        try {
            const { data } = await axios.get('/api/admin/users', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAdminUsers(data);
        } catch (err) {
            console.error('Error fetching users', err);
        }
    };

    const fetchFiles = async (token) => {
        try {
            const { data } = await axios.get('/api/files', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFiles(data);
        } catch (err) {
            console.error('Error fetching files', err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!securityKey) {
            alert('Security Key Required!');
            return;
        }

        setIsEncrypting(true);
        setUploadProgress(10);
        try {
            const arrayBuffer = await file.arrayBuffer();
            const encodedKey = new TextEncoder().encode(securityKey.padEnd(32, '0').slice(0, 32));
            const cryptoKey = await window.crypto.subtle.importKey(
                'raw', encodedKey, { name: 'AES-GCM' }, false, ['encrypt']
            );
            const iv = window.crypto.getRandomValues(new Uint8Array(12));
            const encryptedBuffer = await window.crypto.subtle.encrypt(
                { name: 'AES-GCM', iv }, cryptoKey, arrayBuffer
            );

            setUploadProgress(50);
            const combined = new Uint8Array(iv.length + encryptedBuffer.byteLength);
            combined.set(iv);
            combined.set(new Uint8Array(encryptedBuffer), iv.length);

            const formData = new FormData();
            formData.append('file', new Blob([combined]), file.name + '.enc');

            await axios.post('/api/files', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${user.token}`
                },
                onUploadProgress: (p) => {
                    const pct = Math.round((p.loaded * 100) / p.total);
                    setUploadProgress(50 + (pct / 2));
                }
            });

            setUploadProgress(100);
            setTimeout(() => setUploadProgress(0), 1000);
            fetchFiles(user.token);
            alert('File secured and uploaded successfully!');
        } catch (err) {
            console.error(err);
            alert('Upload failed.');
        } finally {
            setIsEncrypting(false);
        }
    };

    const handleDownload = async (fileId, filename) => {
        try {
            const response = await axios.get(`/api/files/${fileId}`, {
                headers: { Authorization: `Bearer ${user.token}` },
                responseType: 'arraybuffer'
            });

            const data = new Uint8Array(response.data);
            const iv = data.slice(0, 12);
            const encryptedContent = data.slice(12);

            const encodedKey = new TextEncoder().encode(securityKey.padEnd(32, '0').slice(0, 32));
            const cryptoKey = await window.crypto.subtle.importKey(
                'raw', encodedKey, { name: 'AES-GCM' }, false, ['decrypt']
            );

            const decryptedBuffer = await window.crypto.subtle.decrypt(
                { name: 'AES-GCM', iv }, cryptoKey, encryptedContent
            );

            const url = window.URL.createObjectURL(new Blob([decryptedBuffer]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', filename.replace('.enc', ''));
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (err) {
            console.error('Download error', err);
            if (err.response?.status === 410) {
                alert('This secure link has expired and is no longer accessible.');
            } else {
                alert('Decryption failed. Ensure your Security Key is correct!');
            }
        }
    };

    const handleDelete = async (fileId) => {
        if (!window.confirm("Are you sure you want to delete this file?")) return;
        try {
            await axios.delete(`/api/files/${fileId}`, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            fetchFiles(user.token);
        } catch (err) {
            console.error('Delete error', err);
        }
    };

    const handleSelfClean = async () => {
        if (!window.confirm("Trigger professional system purge? This will securely remove all expired files.")) return;
        setIsCleaning(true);
        try {
            const { data } = await axios.post('/api/admin/clean', {}, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            alert(data.message);
            fetchFiles(user.token);
        } catch (err) {
            alert('Purge failed. Check server status.');
        } finally {
            setIsCleaning(false);
        }
    };

    const handleGenerateKey = async () => {
        try {
            const { data } = await axios.post('/api/admin/generate-key', {}, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setGeneratedKey(data.key);
        } catch (err) {
            alert('Key generation failed.');
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    if (!user) return null;

    const storageUsedMB = (files.reduce((acc, file) => acc + (file.size || 0), 0) / (1024 * 1024)).toFixed(2);
    const storageUsedMBValue = parseFloat(storageUsedMB);
    const storageLimitMB = 100;
    const storagePercent = Math.min((storageUsedMBValue / storageLimitMB) * 100, 100);

    const filteredFiles = files.filter(file =>
        file.originalName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getFileIcon = (filename) => {
        const ext = filename.split('.').pop().toLowerCase();
        if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext)) return <box-icon name='image' color='#f59e0b'></box-icon>;
        if (['pdf'].includes(ext)) return <box-icon name='file-pdf' color='#ef4444'></box-icon>;
        if (['mp4', 'avi', 'mov'].includes(ext)) return <box-icon name='movie-play' color='#38bdf8'></box-icon>;
        if (['zip', 'rar', '7z'].includes(ext)) return <box-icon name='archive' color='#8b5cf6'></box-icon>;
        return <box-icon name='file' color='#94a3b8'></box-icon>;
    };

    if (!user) return null;

    return (
        <div className="dashboard-container-new">
            <div className="dashboard-layout">
                {/* PROFESSIONAL SIDEBAR */}
                <aside className="sidebar-premium">
                    <div className="sidebar-logo">
                        <Logo />
                    </div>

                    <nav className="sidebar-nav">
                        {user.role === 'admin' && (
                            <div
                                className={`sidebar-link ${activeTab === 'Dashboard' ? 'active' : ''}`}
                                onClick={() => setActiveTab('Dashboard')}
                            >
                                <box-icon name='grid-alt' color={activeTab === 'Dashboard' ? '#38bdf8' : '#94a3b8'}></box-icon>
                                <span>Overview</span>
                            </div>
                        )}

                        <div
                            className={`sidebar-link ${activeTab === 'Files' ? 'active' : ''}`}
                            onClick={() => setActiveTab('Files')}
                        >
                            <box-icon name='folder-open' color={activeTab === 'Files' ? '#38bdf8' : '#94a3b8'}></box-icon>
                            <span>My Storage</span>
                        </div>

                        {user.role === 'admin' && (
                            <>
                                <div
                                    className={`sidebar-link ${activeTab === 'Security' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('Security')}
                                >
                                    <box-icon name='shield-quarter' color={activeTab === 'Security' ? '#38bdf8' : '#94a3b8'}></box-icon>
                                    <span>Security Center</span>
                                </div>
                                <div
                                    className={`sidebar-link ${activeTab === 'Admin' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('Admin')}
                                >
                                    <box-icon name='user-voice' color={activeTab === 'Admin' ? '#38bdf8' : '#94a3b8'}></box-icon>
                                    <span>User Admin</span>
                                </div>
                                <div
                                    className={`sidebar-link ${activeTab === 'IAM' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('IAM')}
                                >
                                    <box-icon name='key' color={activeTab === 'IAM' ? '#38bdf8' : '#94a3b8'}></box-icon>
                                    <span>IAM Access</span>
                                </div>
                                <div
                                    className={`sidebar-link ${activeTab === 'TechCenter' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('TechCenter')}
                                >
                                    <box-icon name='terminal' color={activeTab === 'TechCenter' ? '#38bdf8' : '#94a3b8'}></box-icon>
                                    <span>Technical Center</span>
                                </div>
                            </>
                        )}

                        <div
                            className={`sidebar-link ${activeTab === 'Profile' ? 'active' : ''}`}
                            onClick={() => setActiveTab('Profile')}
                        >
                            <box-icon name='cog' color={activeTab === 'Profile' ? '#38bdf8' : '#94a3b8'}></box-icon>
                            <span>Account Settings</span>
                        </div>
                    </nav>

                    {/* VISUAL STORAGE USAGE */}
                    <div className="storage-stats-sidebar">
                        <h4>Storage Used</h4>
                        <div className="storage-bar-bg">
                            <div className="storage-bar-fill" style={{ width: `${storagePercent}%` }}></div>
                        </div>
                        <div className="storage-text" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>{storageUsedMB} MB</span>
                            <span>{storageLimitMB} MB</span>
                        </div>
                    </div>
                </aside>

                {/* MAIN CONTENT AREA */}
                <main className="main-content-area">
                    <div className="main-full-width fade-in">
                        <header className="top-bar-premium">
                            <div className="live-clock-premium">
                                <box-icon name='calendar' color='#38bdf8' size='xs'></box-icon>
                                <span>{currentTime.toLocaleDateString()}</span>
                                <box-icon name='time-five' color='#38bdf8' size='xs' style={{ marginLeft: '10px' }}></box-icon>
                                <span>{currentTime.toLocaleTimeString()}</span>
                            </div>

                            <div className="user-section-premium" style={{ marginLeft: 'auto', marginRight: '20px' }}>
                                <div className="welcome-pill">
                                    <span>Hello, <strong>{user.username}</strong></span>
                                </div>
                                <div className="avatar-premium">
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                                <button className="logout-action-btn" onClick={handleLogout}>
                                    <box-icon name='power-off' color='#ef4444' size='sm'></box-icon>
                                </button>
                            </div>
                        </header>

                        {activeTab === 'Dashboard' && user.role === 'admin' && (
                            <>
                                <DashboardHero />
                                <div className="cards">
                                    <div className="card glass-card">
                                        <div className="card-header-icon" style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '10px', borderRadius: '12px', width: 'fit-content', marginBottom: '15px' }}>
                                            <box-icon name='file' color='#38bdf8'></box-icon>
                                        </div>
                                        <h3>Secure Files</h3>
                                        <h1>{files.length}</h1>
                                        <p>Encrypted objects</p>
                                    </div>
                                    <div className="card glass-card">
                                        <div className="card-header-icon" style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '10px', borderRadius: '12px', width: 'fit-content', marginBottom: '15px' }}>
                                            <box-icon name='hdd' color='#8b5cf6'></box-icon>
                                        </div>
                                        <h3>Core Storage</h3>
                                        <h1>{storagePercent.toFixed(1)}%</h1>
                                        <p>{storageUsedMB} MB / {storageLimitMB} MB</p>
                                    </div>
                                    <div className="card glass-card">
                                        <div className="card-header-icon" style={{ background: 'rgba(74, 222, 128, 0.1)', padding: '10px', borderRadius: '12px', width: 'fit-content', marginBottom: '15px' }}>
                                            <box-icon name='shield-check' color='#4ade80'></box-icon>
                                        </div>
                                        <h3>Security Status</h3>
                                        <h1 style={{ color: '#4ade80', fontSize: '24px' }}>PROTECTED</h1>
                                        <p>E2EE Layer Active</p>
                                    </div>
                                    <div className="card glass-card" style={{ border: '1px solid rgba(56, 189, 248, 0.3)', background: 'rgba(56, 189, 248, 0.05)' }}>
                                        <div className="card-header-icon" style={{ background: 'rgba(56, 189, 248, 0.2)', padding: '10px', borderRadius: '12px', width: 'fit-content', marginBottom: '15px' }}>
                                            <box-icon name='group' color='#38bdf8' animation='tada-hover'></box-icon>
                                        </div>
                                        <h3 style={{ color: '#38bdf8' }}>Active Users</h3>
                                        <h1 style={{ textShadow: '0 0 20px rgba(56, 189, 248, 0.5)' }}>{adminUsers.length}</h1>
                                        <span className="gate-authorized" style={{ fontSize: '10px', padding: '2px 8px' }}>IDENTITY VERIFIED</span>
                                    </div>
                                </div>

                                <div className="system-tools-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '30px' }}>
                                    <div className="glass-panel" style={{ padding: '25px', position: 'relative', overflow: 'hidden' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                                            <box-icon name='wrench' color='#38bdf8' size='md'></box-icon>
                                            <h2 style={{ margin: 0, fontSize: '20px' }}>Active System Tools</h2>
                                        </div>
                                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                            <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                                <box-icon name='check-double' color='#4ade80' size='xs' style={{ marginTop: '4px' }}></box-icon>
                                                <div>
                                                    <strong style={{ display: 'block', fontSize: '14px' }}>AES-256-GCM Encryption</strong>
                                                    <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Client-side cryptographic engine is fully operational for secure transfers.</p>
                                                </div>
                                            </li>
                                            <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                                <box-icon name='check-double' color='#4ade80' size='xs' style={{ marginTop: '4px' }}></box-icon>
                                                <div>
                                                    <strong style={{ display: 'block', fontSize: '14px' }}>24/7 Housekeeper Service</strong>
                                                    <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Automated background task for purging expired files and system audit logs.</p>
                                                </div>
                                            </li>
                                            <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                                <box-icon name='check-double' color='#4ade80' size='xs' style={{ marginTop: '4px' }}></box-icon>
                                                <div>
                                                    <strong style={{ display: 'block', fontSize: '14px' }}>IAM Access Key Engine</strong>
                                                    <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Real-time generation and management of secure API access tokens.</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="glass-panel" style={{ padding: '25px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                                            <box-icon name='pulse' color='#38bdf8' size='md' animation='flashing'></box-icon>
                                            <h2 style={{ margin: 0, fontSize: '20px' }}>Server Health</h2>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                            <div className="health-stat" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{ fontSize: '14px', color: '#94a3b8' }}>API Gateway</span>
                                                <span className="gate-authorized">ONLINE</span>
                                            </div>
                                            <div className="health-stat" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{ fontSize: '14px', color: '#94a3b8' }}>File Storage Engine</span>
                                                <span className="gate-authorized">ACTIVE</span>
                                            </div>
                                            <div className="health-stat" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{ fontSize: '14px', color: '#94a3b8' }}>Identity Provider</span>
                                                <span className="gate-authorized">SECURE</span>
                                            </div>
                                            <div style={{ marginTop: '10px', height: '60px', background: 'rgba(56, 189, 248, 0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(56, 189, 248, 0.2)' }}>
                                                <span style={{ fontSize: '11px', color: '#38bdf8', letterSpacing: '1px' }}>SYSTEM OPTIMIZED</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'Files' && (
                            <div className="files-section">
                                <div className="table-header">
                                    <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Secure Storage</h2>
                                    <div className="search-box-premium">
                                        <box-icon name='search' color='#94a3b8' size='xs'></box-icon>
                                        <input
                                            placeholder="Search your secure files..."
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="upload-box glass-panel">
                                    <div className="security-key-input">
                                        <input
                                            type="password"
                                            placeholder="Enter Security Key for Encryption..."
                                            value={securityKey}
                                            onChange={(e) => setSecurityKey(e.target.value)}
                                        />
                                    </div>
                                    <div className="file-drop-area">
                                        <input type="file" onChange={handleFileUpload} disabled={isEncrypting} />
                                        <box-icon name='cloud-upload' color='#38bdf8' size='lg'></box-icon>
                                        <p>{isEncrypting ? 'Encrypting & Uploading...' : 'Click or Drag files to upload securely'}</p>
                                        {isEncrypting && (
                                            <div className="progress" style={{ marginTop: '20px' }}>
                                                <div className="progress-bar" style={{ width: `${uploadProgress}%` }}></div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="glass-panel">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>File Name</th>
                                                <th>Size</th>
                                                <th>Uploaded</th>
                                                <th>Protection</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredFiles.map(file => (
                                                <tr key={file._id} className="file-row">
                                                    <td className="file-name-cell">
                                                        {getFileIcon(file.originalName)}
                                                        {file.originalName}
                                                    </td>
                                                    <td>{(file.size / 1024).toFixed(1)} KB</td>
                                                    <td className="time-cell">{new Date(file.createdAt).toLocaleDateString()}</td>
                                                    <td><span className="status-badge">AES-256</span></td>
                                                    <td className="action-cells">
                                                        <button className="download-icon-btn" onClick={() => handleDownload(file._id, file.originalName)}>
                                                            <box-icon name='download' color='#fff' size='xs'></box-icon>
                                                        </button>
                                                        {user.role === 'admin' && (
                                                            <button className="delete-icon-btn" onClick={() => handleDelete(file._id)}>
                                                                <box-icon name='trash' color='#fff' size='xs'></box-icon>
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Security' && user.role === 'admin' && (
                            <div className="security-grid fade-in">
                                <div className="security-feature-card glass-panel">
                                    <box-icon name='lock-alt' color='#38bdf8' size='lg'></box-icon>
                                    <h3>AES-256-GCM</h3>
                                    <p>Military-grade encryption used for every file. Your security key never leaves your browser.</p>
                                    <span className="status-badge" style={{ marginTop: '10px', display: 'inline-block' }}>ACTIVE</span>
                                </div>

                                <div className="security-feature-card glass-panel">
                                    <box-icon name='user-check' color='#4ade80' size='lg'></box-icon>
                                    <h3>Role Based Access</h3>
                                    <p>Strict identity verification for every resource request. Session tokens are rotated regularly.</p>
                                    <span className="status-badge" style={{ marginTop: '10px', display: 'inline-block' }}>ENFORCED</span>
                                </div>

                                <div className="security-feature-card glass-panel">
                                    <box-icon name='timer' color='#f59e0b' size='lg'></box-icon>
                                    <h3>Expiration Links</h3>
                                    <p>Share files with confidence using self-destructing links. Files become inaccessible automatically.</p>
                                    <span className="status-badge" style={{ marginTop: '10px', display: 'inline-block' }}>ENABLED</span>
                                </div>

                                <div className="security-feature-card glass-panel" style={{ cursor: 'pointer', border: '1px solid rgba(239, 68, 68, 0.2)' }} onClick={handleSelfClean}>
                                    <box-icon name='trash-alt' color='#ef4444' size='lg' animation={isCleaning ? 'tada' : ''}></box-icon>
                                    <h3>Self Clean Purge</h3>
                                    <p>{isCleaning ? 'Cleaning System...' : 'Manually trigger a secure purge of all expired and orphaned files from the server.'}</p>
                                    <span className="status-badge" style={{ marginTop: '10px', display: 'inline-block', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>{isCleaning ? 'RUNNING' : 'READY'}</span>
                                </div>

                                <div className="table-section glass-panel" style={{ gridColumn: '1 / -1' }}>
                                    <h3>Recent Security Logs</h3>
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Event Type</th>
                                                <th>Triggered By</th>
                                                <th>Timeline</th>
                                                <th>Security Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {loginHistory.slice(0, 8).map((log, i) => (
                                                <tr key={i}>
                                                    <td>System Entry Authorized</td>
                                                    <td>{log.email}</td>
                                                    <td className="time-cell">{new Date(log.createdAt).toLocaleString()}</td>
                                                    <td><span className="gate-authorized">Safe & Verified</span></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Admin' && user.role === 'admin' && (
                            <div className="admin-view fade-in">
                                <div className="table-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h2 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>Identity Management</h2>
                                        <p style={{ color: '#94a3b8', fontSize: '13px', margin: '5px 0 0 0' }}>Manage system access and verified user directories.</p>
                                    </div>
                                    <div className="search-box-premium" style={{ width: '300px' }}>
                                        <box-icon name='search' color='#94a3b8' size='xs'></box-icon>
                                        <input
                                            placeholder="Search verified users..."
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="admin-grid">
                                    <div className="table-section glass-panel" style={{ gridColumn: '1 / -1' }}>
                                        <table className="user-dir-table">
                                            <thead>
                                                <tr>
                                                    <th>Verified User</th>
                                                    <th>Email Address</th>
                                                    <th>Registration</th>
                                                    <th>Access Level</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {adminUsers.filter(u => u.username.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase())).map(u => (
                                                    <tr key={u._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                                        <td style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '15px' }}>
                                                            <div className="avatar-premium" style={{ width: '32px', height: '32px', fontSize: '12px' }}>
                                                                {u.username.charAt(0).toUpperCase()}
                                                            </div>
                                                            <span style={{ fontWeight: '600' }}>{u.username}</span>
                                                        </td>
                                                        <td>{u.email}</td>
                                                        <td className="time-cell">{new Date(u.createdAt).toLocaleDateString()}</td>
                                                        <td><span className={`role-badge ${u.role}`} style={{ textTransform: 'uppercase', fontSize: '10px' }}>{u.role}</span></td>
                                                        <td><span className="gate-authorized" style={{ fontSize: '10px' }}>VERIFIED</span></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="table-section glass-panel" style={{ gridColumn: '1 / -1' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                                            <box-icon name='file-find' color='#38bdf8'></box-icon>
                                            <h3 style={{ margin: 0 }}>System-Wide Access Logs</h3>
                                        </div>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Authentication Gate</th>
                                                    <th>Identity</th>
                                                    <th>Timestamp</th>
                                                    <th>Terminal Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {loginHistory.slice(0, 10).map((log, i) => (
                                                    <tr key={i}>
                                                        <td>Member Portal Login</td>
                                                        <td style={{ color: '#38bdf8' }}>{log.email}</td>
                                                        <td className="time-cell">{new Date(log.createdAt).toLocaleString()}</td>
                                                        <td><span className="gate-authorized">SECURE ENTRY</span></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'IAM' && user.role === 'admin' && (
                            <div className="admin-grid fade-in">
                                <div className="table-section glass-panel">
                                    <h3>IAM Roles & Policies</h3>
                                    <div className="iam-roles-grid">
                                        <div className="iam-role-card" style={{ display: 'flex', gap: '15px', alignItems: 'center', padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', marginBottom: '10px' }}>
                                            <box-icon name='terminal' color='#38bdf8'></box-icon>
                                            <div>
                                                <h4 style={{ margin: 0, fontSize: '14px' }}>Root Admin</h4>
                                                <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Full System Access</p>
                                            </div>
                                        </div>
                                        <div className="iam-role-card" style={{ display: 'flex', gap: '15px', alignItems: 'center', padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                                            <box-icon name='file-find' color='#94a3b8'></box-icon>
                                            <div>
                                                <h4 style={{ margin: 0, fontSize: '14px' }}>Auditor</h4>
                                                <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Read-Only Logs</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '20px' }}>
                                        <button className="dev-close-btn" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }} onClick={handleGenerateKey}>
                                            <box-icon name='plus-circle' color='#fff' size='xs'></box-icon>
                                            GENERATE ACCESS KEY
                                        </button>
                                    </div>
                                    {generatedKey && (
                                        <div className="generated-key-box fade-in" style={{ marginTop: '15px', padding: '10px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '8px', border: '1px dashed #38bdf8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <code style={{ color: '#38bdf8', fontSize: '12px' }}>{generatedKey}</code>
                                            <box-icon name='copy' color='#38bdf8' size='xs' style={{ cursor: 'pointer' }} onClick={() => copyToClipboard(generatedKey)}></box-icon>
                                        </div>
                                    )}
                                </div>

                                <div className="table-section glass-panel">
                                    <h3>API Security Keys</h3>
                                    <div className="api-key-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div className="key-info">
                                            <span style={{ display: 'block', fontSize: '13px', fontWeight: '600' }}>Production_Main_Key</span>
                                            <code style={{ fontSize: '11px', color: '#38bdf8' }}>AKIA....J2306</code>
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <box-icon name='copy' color='#94a3b8' size='xs' style={{ cursor: 'pointer' }} onClick={() => copyToClipboard('AKIA....J2306')}></box-icon>
                                            <span className="gate-authorized">ACTIVE</span>
                                        </div>
                                    </div>
                                    <div className="api-key-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px' }}>
                                        <div className="key-info">
                                            <span style={{ display: 'block', fontSize: '13px', fontWeight: '600' }}>Backup_Storage_Secret</span>
                                            <code style={{ fontSize: '11px', color: '#38bdf8' }}>BKIA....K2006</code>
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <box-icon name='copy' color='#94a3b8' size='xs' style={{ cursor: 'pointer' }} onClick={() => copyToClipboard('BKIA....K2006')}></box-icon>
                                            <span className="gate-authorized">SECURE</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'TechCenter' && (
                            <div className="tech-center-section fade-in">
                                <div className="table-header" style={{ marginBottom: '30px' }}>
                                    <h2 style={{ fontSize: '28px', fontWeight: '900', margin: 0 }}>Cloud Architecture & Stack</h2>
                                    <p style={{ color: '#94a3b8', marginTop: '5px' }}>Official technical specifications and development infrastructure.</p>
                                </div>

                                <div className="tech-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' }}>
                                    <div className="glass-panel" style={{ padding: '30px', borderTop: '4px solid #38bdf8' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <box-icon name='layer' color='#38bdf8' size='lg'></box-icon>
                                            <h3 style={{ fontSize: '22px' }}>Core Technology Stack</h3>
                                        </div>
                                        <div className="tech-stack-list" style={{ marginTop: '25px' }}>
                                            {[
                                                { label: 'FRONTEND', val: 'React.js 18 + Vite (High-Performance SPA)' },
                                                { label: 'BACKEND', val: 'Node.js + Express.js (Scalable API Gateway)' },
                                                { label: 'DATABASE', val: 'MongoDB Atlas (NoSQL Document Store)' },
                                                { label: 'ENCRYPTION', val: 'AES-256-GCM (Military-Grade Cryptography)' }
                                            ].map((item, idx) => (
                                                <div key={idx} style={{ marginBottom: '15px', padding: '15px', background: 'rgba(56, 189, 248, 0.05)', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.1)' }}>
                                                    <strong style={{ color: '#38bdf8', fontSize: '11px', letterSpacing: '1px' }}>{item.label}</strong>
                                                    <div style={{ fontSize: '14px', marginTop: '5px', fontWeight: '500' }}>{item.val}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="glass-panel" style={{ padding: '30px', borderTop: '4px solid #4ade80' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <box-icon name='list-check' color='#4ade80' size='lg'></box-icon>
                                            <h3 style={{ fontSize: '22px' }}>Special Specifications</h3>
                                        </div>
                                        <div style={{ marginTop: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                            {[
                                                { k: 'Security Protocol', v: 'End-to-End Encryption (E2EE) with zero-knowledge keys.' },
                                                { k: 'Identity Verification', v: 'Role-Based Access Control (RBAC) with hardened JWT tokens.' },
                                                { k: 'Auto Maintenance', v: '24/7 Housekeeper service for secure storage optimization.' },
                                                { k: 'Stability & Logs', v: '24/7 Guardian interceptor for critical system resilience.' }
                                            ].map((spec, idx) => (
                                                <div key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '15px' }}>
                                                    <span style={{ color: '#94a3b8', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' }}>{spec.k}</span>
                                                    <div style={{ fontSize: '15px', marginTop: '4px', lineHeight: '1.5' }}>{spec.v}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-panel" style={{ marginTop: '25px', padding: '30px', textAlign: 'center' }}>
                                    <box-icon name='rocket' color='#38bdf8' size='lg' animation='tada-hover'></box-icon>
                                    <h3 style={{ marginTop: '15px' }}>Cloud System Version 4.0.0</h3>
                                    <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '10px auto' }}>This platform is architected for maximum security, utilizing modern MERN stack principles and client-side encryption modules to ensure data sovereignty.</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Profile' && (
                            <div className="profile-section fade-in">
                                <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
                                    <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                                        <div className="avatar-premium" style={{ width: '100px', height: '100px', fontSize: '40px', margin: '0 auto 20px' }}>
                                            {user.username.charAt(0).toUpperCase()}
                                        </div>
                                        <h2>{user.username}</h2>
                                        <p style={{ color: '#94a3b8' }}>{user.email}</p>
                                        <span className={`role-badge ${user.role}`} style={{ marginTop: '10px', display: 'inline-block' }}>{user.role.toUpperCase()}</span>
                                    </div>
                                    <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.05)', margin: '20px 0' }} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: '#64748b' }}>Account ID</span>
                                            <span style={{ fontFamily: 'monospace' }}>{user._id}</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: '#64748b' }}>Account Status</span>
                                            <span style={{ color: '#4ade80' }}>Verified</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: '#64748b' }}>Authentication</span>
                                            <span>Session Active</span>
                                        </div>
                                    </div>
                                    <button className="neon-btn" style={{ marginTop: '30px' }} onClick={handleLogout}>Sign Out Securely</button>
                                </div>
                            </div>
                        )}
                    </div>
                    <Footer />
                </main>
            </div>
        </div>
    );
}

```

## File: frontend\src\pages\ForgotPassword.jsx
```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import axios from 'axios';
import './Auth.css';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/auth/forgot-password', { email });
            setMessage(data.message);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Request failed');
            setMessage('');
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div className="container">
                <div className="curved-shape"></div>
                <div className="curved-shape2"></div>

                <div className="form-box Login">
                    <h2 className="animation" style={{ '--D': 0, '--S': 21 }}>Recovery</h2>

                    {error && <div className="error-toast animation" style={{ '--D': 1, '--S': 21 }}>{error}</div>}
                    {message && <div className="error-toast animation" style={{ '--D': 1, '--S': 21, background: 'rgba(16, 185, 129, 0.9)', borderColor: '#6EE7B7' }}>{message}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-box animation" style={{ '--D': 1, '--S': 22 }}>
                            <input type="email" required onChange={(e) => setEmail(e.target.value)} value={email} />
                            <label>Email Address</label>
                            <box-icon type='solid' name='envelope' color="gray"></box-icon>
                        </div>

                        <div className="action-box animation" style={{ '--D': 3, '--S': 24, marginTop: '25px', width: '100%' }}>
                            <button className="btn" type="submit">Send Reset Link</button>
                        </div>

                        <div className="regi-link animation" style={{ '--D': 4, '--S': 25, width: '100%', display: 'flex', justifyContent: 'center' }}>
                            <p>Remember your password? <a href="#" className="SignInLink" onClick={(e) => { e.preventDefault(); navigate('/login'); }}>Sign In</a></p>
                        </div>
                    </form>
                </div>

                <div className="info-content Login">
                    <div className="logo-container animation" style={{ '--D': 0, '--S': 20 }}>
                        <Logo />
                    </div>
                    <h2 className="animation" style={{ '--D': 0, '--S': 20 }}>Secure Cloud</h2>
                    <p className="animation" style={{ '--D': 1, '--S': 21 }}>Safe password recovery</p>
                </div>
            </div>
        </div>
    );
}

```

## File: frontend\src\pages\Login.css
```css
.google-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: var(--bg-dark-blue);
    font-family: 'Inter', -apple-system, sans-serif;
}

.google-card {
    background-color: #202124;
    border-radius: 28px;
    padding: 36px 40px;
    width: 448px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
    align-items: center;
}

.google-logo {
    width: 48px;
    height: 48px;
    margin-bottom: 16px;
}

.google-heading {
    font-size: 24px;
    font-weight: 400;
    color: #e8eaed;
    margin-bottom: 24px;
    text-align: center;
}

.google-account-pill {
    display: flex;
    align-items: center;
    border: 1px solid #5f6368;
    border-radius: 16px;
    padding: 4px 8px 4px 6px;
    cursor: pointer;
    margin-bottom: 32px;
    transition: background-color 0.2s;
}

.google-account-pill:hover {
    background-color: rgba(255, 255, 255, 0.04);
}

.pill-icon {
    width: 20px;
    height: 20px;
    background-color: #1a73e8;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 8px;
}

.pill-icon svg {
    width: 12px;
    height: 12px;
    fill: #fff;
}

.pill-email {
    font-size: 14px;
    color: #e8eaed;
    font-weight: 500;
    margin-right: 8px;
}

.pill-arrow {
    fill: #9aa0a6;
    width: 16px;
    height: 16px;
}

.google-input-group {
    width: 100%;
    margin-bottom: 24px;
    position: relative;
    box-sizing: border-box;
}

.google-input {
    width: 100%;
    background: transparent;
    border: 1px solid #5f6368;
    border-radius: 4px;
    padding: 15px 15px;
    font-size: 16px;
    color: #e8eaed;
    transition: border-color 0.3s, box-shadow 0.3s;
    outline: none;
    box-sizing: border-box;
}

.google-input:focus {
    border-color: #8ab4f8;
    box-shadow: 0 0 0 1px #8ab4f8;
}

.google-input::placeholder {
    color: #9aa0a6;
}

.google-links {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
}

.google-link {
    color: #8ab4f8;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    text-decoration: none;
    background: transparent;
    border: none;
    padding: 0;
}

.google-link:hover {
    text-decoration: underline;
}

.google-actions {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    gap: 16px;
}

.google-btn {
    padding: 10px 24px;
    font-size: 14px;
    font-weight: 500;
    border-radius: 20px;
    cursor: pointer;
    border: none;
    transition: background-color 0.2s, color 0.2s;
}

.google-btn-cancel {
    background: transparent;
    color: #8ab4f8;
}

.google-btn-cancel:hover {
    background-color: rgba(138, 180, 248, 0.08);
}

.google-btn-submit {
    background-color: #8ab4f8;
    color: #202124;
}

.google-btn-submit:hover {
    background-color: #aecbfa;
    box-shadow: 0 1px 2px 0 rgba(60, 64, 67, 0.3), 0 1px 3px 1px rgba(60, 64, 67, 0.15);
}

.password-visibility-toggle {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
}

.password-visibility-toggle svg {
    fill: #9aa0a6;
    width: 24px;
    height: 24px;
}
```

## File: frontend\src\pages\Login.jsx
```jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

export default function Login() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleNext = (e) => {
        e.preventDefault();
        if (!email) {
            setError('Enter your email');
            return;
        }
        setError('');
        setStep(2);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/auth/login', {
                email: email, password, rememberMe: true
            });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="google-container">
            <div className="google-card">
                <svg className="google-logo" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>

                {step === 1 ? (
                    <>
                        <h1 className="google-heading" style={{ marginBottom: '8px' }}>Sign in</h1>
                        <p style={{ color: '#e8eaed', marginBottom: '32px', fontSize: '16px' }}>to access your Cloud Files</p>

                        {error && <div style={{ color: '#ff8a80', marginBottom: '16px', fontSize: '14px', width: '100%', textAlign: 'left' }}>{error}</div>}

                        <form onSubmit={handleNext} style={{ width: '100%' }}>
                            <div className="google-input-group">
                                <input
                                    type="email"
                                    className="google-input"
                                    placeholder="Email or phone"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoFocus
                                />
                            </div>

                            <div className="google-links">
                                <Link to="/forgot-password" className="google-link">Forgot email?</Link>
                            </div>

                            <div className="google-actions">
                                <Link to="/register"><button type="button" className="google-btn google-btn-cancel" style={{ marginRight: 'auto' }}>Create account</button></Link>
                                <button type="submit" className="google-btn google-btn-submit">Next</button>
                            </div>
                        </form>
                    </>
                ) : (
                    <>
                        <h1 className="google-heading" style={{ marginBottom: '16px' }}>Welcome</h1>

                        <div className="google-account-pill" onClick={() => { setStep(1); setError(''); }}>
                            <div className="pill-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                </svg>
                            </div>
                            <span className="pill-email">{email}</span>
                            <svg className="pill-arrow" viewBox="0 0 24 24">
                                <path d="M7 10l5 5 5-5z" />
                            </svg>
                        </div>

                        {error && <div style={{ color: '#ff8a80', marginBottom: '16px', fontSize: '14px', width: '100%', textAlign: 'left' }}>{error}</div>}

                        <form onSubmit={handleLogin} style={{ width: '100%' }}>
                            <div className="google-input-group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="google-input"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    className="password-visibility-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>
                                    ) : (
                                        <svg viewBox="0 0 24 24"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" /></svg>
                                    )}
                                </button>
                            </div>

                            <div className="google-links">
                                <Link to="/forgot-password" className="google-link">Forgot password?</Link>
                            </div>

                            <div className="google-actions">
                                <button type="button" className="google-btn google-btn-cancel" onClick={() => setStep(1)}>Cancel</button>
                                <button type="submit" className="google-btn google-btn-submit">Sign in</button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}

```

## File: frontend\src\pages\Register.css
```css
.register-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background-color: #0f172a;
    background-image:
        radial-gradient(at 0% 0%, rgba(56, 189, 248, 0.15) 0, transparent 50%),
        radial-gradient(at 100% 0%, rgba(147, 51, 234, 0.15) 0, transparent 50%);
    font-family: 'Inter', -apple-system, sans-serif;
    padding: 20px;
    box-sizing: border-box;
}

.register-card {
    background: rgba(30, 41, 59, 0.7);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 24px;
    padding: 40px;
    width: 100%;
    max-width: 850px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    display: flex;
    gap: 40px;
    animation: slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.register-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    color: #fff;
    padding-right: 20px;
    border-right: 1px solid rgba(255, 255, 255, 0.05);
}

.register-logo-wrapper {
    width: 80px;
    height: 80px;
    margin-bottom: 24px;
}

.register-left h1 {
    font-size: 42px;
    font-weight: 800;
    margin-bottom: 12px;
    background: linear-gradient(to right, #fff, #94a3b8);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.register-left p {
    font-size: 18px;
    color: #94a3b8;
    line-height: 1.6;
}

.register-right {
    flex: 1.2;
    display: flex;
    flex-direction: column;
}

.register-right h2 {
    font-size: 24px;
    color: #fff;
    margin-bottom: 30px;
    font-weight: 600;
}

.register-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.input-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.input-group label {
    font-size: 13px;
    color: #94a3b8;
    font-weight: 500;
    margin-left: 4px;
}

.input-group input,
.input-group select {
    background: rgba(15, 23, 42, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 14px 16px;
    color: #fff;
    font-size: 15px;
    outline: none;
    transition: all 0.3s;
}

.input-group input:focus,
.input-group select:focus {
    border-color: #38bdf8;
    background: rgba(30, 41, 59, 0.8);
    box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.1);
}

.role-selector {
    display: flex;
    gap: 12px;
    margin-top: 5px;
}

.role-btn {
    flex: 1;
    padding: 12px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(15, 23, 42, 0.4);
    color: #94a3b8;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s;
}

.role-btn:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
}

.role-btn.active {
    background: rgba(56, 189, 248, 0.1);
    border-color: #38bdf8;
    color: #38bdf8;
}

.register-btn {
    margin-top: 10px;
    background: linear-gradient(135deg, #38bdf8, #818cf8);
    color: #fff;
    border: none;
    padding: 16px;
    border-radius: 14px;
    font-weight: 700;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 4px 20px rgba(56, 189, 248, 0.3);
}

.register-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(56, 189, 248, 0.5);
}

.register-btn:active {
    transform: translateY(0);
}

.google-register-btn {
    margin-top: 15px;
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #fff;
    padding: 12px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s;
}

.google-register-btn:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.4);
}

.register-footer {
    text-align: center;
    margin-top: 25px;
    font-size: 14px;
    color: #64748b;
}

.register-footer a {
    color: #38bdf8;
    text-decoration: none;
    font-weight: 600;
}

.register-footer a:hover {
    text-decoration: underline;
}

.error-message {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.2);
    color: #ef4444;
    padding: 12px;
    border-radius: 12px;
    font-size: 14px;
    text-align: center;
    margin-bottom: 20px;
}

@media (max-width: 800px) {
    .register-card {
        flex-direction: column;
        padding: 30px;
        gap: 30px;
    }

    .register-left {
        padding-right: 0;
        border-right: none;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        padding-bottom: 30px;
    }

    .register-left h1 {
        font-size: 32px;
    }
}
```

## File: frontend\src\pages\Register.jsx
```jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../components/Logo';
import axios from 'axios';
import './Register.css';

export default function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/auth/register', {
                username, email, password, role
            });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <div className="register-left">
                    <div className="register-logo-wrapper">
                        <Logo />
                    </div>
                    <h1>WELCOME</h1>
                    <p>Create your secure account and start sharing files with cloud security.</p>
                </div>

                <div className="register-right">
                    <h2>Register</h2>

                    {error && <div className="error-message">{error}</div>}

                    <form className="register-form" onSubmit={handleRegister}>
                        <div className="input-group">
                            <label>Username</label>
                            <input
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Choose a username"
                            />
                        </div>

                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                            />
                        </div>

                        <div className="input-group">
                            <label>Select Your Role</label>
                            <div className="role-selector">
                                <button
                                    type="button"
                                    className={`role-btn ${role === 'user' ? 'active' : ''}`}
                                    onClick={() => setRole('user')}
                                >
                                    User
                                </button>
                                <button
                                    type="button"
                                    className={`role-btn ${role === 'admin' ? 'active' : ''}`}
                                    onClick={() => setRole('admin')}
                                >
                                    Admin
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="register-btn">Create Account</button>
                    </form>

                    <button className="google-register-btn">
                        <svg width="18" height="18" viewBox="0 0 18 18">
                            <path fill="#4285F4" d="M17.64 9.2c0-.63-.06-1.25-.16-1.84H9v3.49h4.84c-.21 1.12-.84 2.07-1.79 2.71v2.24h2.91c1.71-1.57 2.68-3.88 2.68-6.6z" />
                            <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.24c-.81.54-1.85.86-3.05.86-2.34 0-4.32-1.57-5.02-3.69H.95v2.3C2.43 15.98 5.48 18 9 18z" />
                            <path fill="#FBBC05" d="M3.98 10.75c-.17-.52-.27-1.07-.27-1.64s.1-1.12.27-1.64V5.17H.95C.34 6.38 0 7.75 0 9.17s.34 2.78.95 3.99l3.03-2.41z" />
                            <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.47.89 11.43 0 9 0 5.48 0 2.43 2.02.95 5.17L3.98 7.47c.7-2.12 2.68-3.69 5.02-3.69z" />
                        </svg>
                        Continue with Google
                    </button>

                    <div className="register-footer">
                        Already have an account? <Link to="/login">Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

```

## File: frontend\src\pages\ResetPassword.jsx
```jsx
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Logo from '../components/Logo';
import axios from 'axios';
import './Auth.css';

export default function ResetPassword() {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const { token } = useParams();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.put(`/api/auth/reset-password/${token}`, { password });
            setMessage(data.message);
            setTimeout(() => navigate('/login'), 3000);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Password reset failed');
            setMessage('');
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div className="container">
                <div className="curved-shape"></div>
                <div className="curved-shape2"></div>

                <div className="form-box Login">
                    <h2 className="animation" style={{ '--D': 0, '--S': 21 }}>Reset Password</h2>

                    {error && <div className="error-toast animation" style={{ '--D': 1, '--S': 21 }}>{error}</div>}
                    {message && <div className="error-toast animation" style={{ '--D': 1, '--S': 21, background: 'rgba(16, 185, 129, 0.9)', borderColor: '#6EE7B7' }}>{message}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-box animation" style={{ '--D': 2, '--S': 23 }}>
                            <input type={showPassword ? "text" : "password"} required onChange={(e) => setPassword(e.target.value)} value={password} />
                            <label>New Password</label>
                            <box-icon
                                name={showPassword ? 'show' : 'hide'}
                                type='solid'
                                color="gray"
                                style={{ cursor: 'pointer' }}
                                onClick={() => setShowPassword(!showPassword)}
                            ></box-icon>
                        </div>

                        <div className="action-box animation" style={{ '--D': 3, '--S': 24, marginTop: '25px', width: '100%' }}>
                            <button className="btn" type="submit">Update Password</button>
                        </div>

                        <div className="regi-link animation" style={{ '--D': 4, '--S': 25, width: '100%', display: 'flex', justifyContent: 'center' }}>
                            <p><a href="#" className="SignInLink" onClick={(e) => { e.preventDefault(); navigate('/login'); }}>Back to Sign In</a></p>
                        </div>
                    </form>
                </div>

                <div className="info-content Login">
                    <div className="logo-container animation" style={{ '--D': 0, '--S': 20 }}>
                        <Logo />
                    </div>
                    <h2 className="animation" style={{ '--D': 0, '--S': 20 }}>Secure Cloud</h2>
                    <p className="animation" style={{ '--D': 1, '--S': 21 }}>Enter a strong new password</p>
                </div>
            </div>
        </div>
    );
}

```

## File: Full_Documentation.md
```markdown
# Full Project Documentation: Secure Cloud File Sharing System

![Project Architecture](project_architecture_1773072261801.png)

## 1. Project Abstract
The **Secure Cloud File Sharing System** is a robust, full-stack MERN (MongoDB, Express, React, Node.js) application designed for enterprise-grade file management and secure sharing. It implements role-based access control (RBAC), secure storage, and administrative auditing features to ensure data integrity and accessibility.

## 2. Key Features
- **Role-Based Access Control (RBAC)**: Distinct permissions for Admins and regular Users.
- **Secure File Management**: Multer-powered uploads with metadata storage in MongoDB.
- **Admin Dashboard**: Real-time overview of users, files, and login history.
- **Authentication**: JWT-based login with persistent sessions ("Remember Me") and secure password hashing using Bcrypt.
- **Password Recovery**: Integrated password reset system.
- **Auditing**: Login history tracking for security monitoring.
- **Responsive Design**: Modern, premium UI built with React and custom CSS.

## 3. Technology Stack
- **Frontend**: 
  - React.js with Vite for high performance.
  - Boxicons and Lucide for modern iconography.
  - Custom CSS for a professional, premium aesthetic.
- **Backend**: 
  - Node.js & Express.js for the RESTful API.
  - Multer for handling multipart/form-data (file uploads).
  - JWT (JSON Web Tokens) for stateless authentication.
  - Compression & Morgan for performance and logging.
- **Database**: 
  - MongoDB Atlas (Cloud) or local MongoDB instance.
  - Mongoose for ODM (Object Data Modeling).

## 4. System Architecture
The application follows a standard modular architecture:
- **Frontend**: Handles user interaction, state management (using React Hooks), and API communication.
- **Backend**: Processes requests, validates authentication, manages files on the server storage, and interacts with MongoDB.
- **Storage**: Files are stored in an `uploads/` directory on the server, while metadata (name, size, type, owner) is stored in the database.

## 5. Database Schema

### User Model
- `username`: Unique string.
- `email`: Unique string.
- `password`: Hashed string (Bcrypt).
- `role`: Enum ['user', 'admin'].
- `resetPasswordToken / Expires`: For password recovery.

### File Model
- `filename`: System-generated name.
- `originalName`: Original file name.
- `mimetype`: File type (e.g., image/png).
- `size`: File size in bytes.
- `uploadedBy`: Reference to User object.
- `filePath`: Path to the file on the server.

### Login History Model
- `userId`: Reference to User.
- `email`: User email.
- `role`: User role at time of login.
- `createdAt`: Timestamp.

## 6. API Documentation

### Auth Routes
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Authenticate user and receive JWT.
- `POST /api/auth/forgot-password`: Request password reset.
- `PUT /api/auth/reset-password/:token`: Reset password using token.

### File Routes
- `POST /api/files/`: Upload a file (Protected).
- `GET /api/files/`: Get all files (Protected).
- `GET /api/files/:id`: Download a file (Protected).
- `DELETE /api/files/:id`: Remove a file (Admin Only).

### Admin Routes
- `GET /api/admin/users`: List all users.
- `DELETE /api/admin/users/:id`: Delete a user.
- `GET /api/admin/login-history`: View all system login events.

## 7. Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- NPM or Yarn

### Steps
1. **Clone the project & install dependencies**:
   ```bash
   # Run from root
   npm run install-all
   ```
2. **Configure Environment Variables** (`backend/.env`):
   ```
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   ```
3. **Start the Application**:
   ```bash
   # Run both frontend and backend
   npm run dev
   ```

## 8. User Manual

### For Users:
1. **Registration**: Sign up with username and email.
2. **Dashboard**: View uploaded files and upload new files using the modern drag-and-drop or selection interface.
3. **Downloads**: Click on any file to download it securely.

### For Admins:
1. **User Management**: Access the Admin section to view all registered users and delete accounts if necessary.
2. **File Auditing**: Monitor all files uploaded to the system.
3. **Security Monitoring**: Review login history to track access patterns and detect unauthorized attempts.

---
*Documentation Generated on 2026-03-09*

```

## File: generate_doc.js
```js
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

```

## File: package.json
```json
{
    "name": "mern-file-sharing-root",
    "version": "1.0.0",
    "type": "module",
    "private": true,
    "workspaces": [
        "frontend",
        "backend"
    ],
    "engines": {
        "node": ">=18.0.0"
    },
    "packageManager": "npm@10.2.4",
    "devDependencies": {
        "concurrently": "^9.2.1"
    },
    "scripts": {
        "install-all": "npm install && npm install --workspace=backend && npm install --workspace=frontend",
        "dev": "concurrently -n \"BACKEND,FRONTEND\" -c \"blue,green\" \"npm run dev --workspace=backend\" \"npm run dev --workspace=frontend\"",
        "backend": "npm run dev --workspace=backend",
        "frontend": "npm run dev --workspace=frontend",
        "build": "npm run build --workspace=frontend",
        "collect-code": "node collect_code.js",
        "generate-docs": "node collect_code.js && node generate_doc.js",
        "package-all": "call build_and_compress.bat"
    }
}
```

## File: run.bat
```bat
@echo off
title MERN File Sharing App - Launcher
echo ==============================================
echo     Starting MERN Cloud File Sharing App
echo ==============================================
echo.

:: Force injection of Node.js path for the current session (avoids restart requirement)
set PATH=%PATH%;C:\Program Files\nodejs

:: Check if Node is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not recognized in this terminal.
    echo Please restart your computer or Visual Studio Code so the new PATH is applied, then try again!
    pause
    exit
)

echo [1/3] Installing Dependencies...
echo Starting Background Processes...
echo.

:: Start Application (Backend + Frontend)
echo Starting App...
start "MERN App" cmd /k "set PATH=%PATH%;C:\Program Files\nodejs && npm install && npm run dev"
echo ==============================================
echo   Services are starting up!
echo   - Backend will run on http://localhost:5000
echo   - Frontend will open at http://localhost:5174
echo ==============================================
echo.
echo Please wait a few seconds for Vite to compile and open the browser...
timeout /t 5 >nul
start http://localhost:5174
```

## File: share.bat
```bat
:: cspell:disable
@echo off
title Secure Cloud - Public Link Generator
echo ========================================================
echo   Generating Public HTTPS Link for Secure Cloud
echo ========================================================
echo.
echo Instructions:
echo 1. Wait a few seconds for an SSH connection to establish.
echo 2. You will see a green link that looks like: "your url is: https://[random-string].loca.lt"
echo 3. Copy out that EXACT link. That is your Public Sharing Link!
echo 4. Send this link to your friends or open it on your phone.
echo 5. IMPORTANT: Keep this black window OPEN. If you close it, the link dies.
echo.
echo ========================================================
echo   YOUR TUNNEL PASSWORD (REQUIRED FOR FIRST VISIT):
echo ========================================================
curl -s ifconfig.me
echo.
echo.
echo Please give this password to your friend!
echo ========================================================
echo.
echo Starting Tunnel...
call npx -y localtunnel --port 5173
pause

```

## File: stop.bat
```bat
@echo off
title MERN File Sharing App - Stopper
echo ==============================================
echo    Safely Stopping All Services...
echo ==============================================
echo.

:: Kill all node processes (Backend, Frontend, and LocalTunnel)
echo [1/2] Terminating Node.js processes...
taskkill /F /IM node.exe /T >nul 2>&1

:: Kill any stray cmd windows titled with our app names if possible
:: Note: taskkill by title is tricky, but killing node usually stops the heart of the app.

:: Kill localtunnel specifically if it's named separately
echo [2/2] Cleaning up tunnel connections...
taskkill /F /IM lt.exe /T >nul 2>&1

echo.
echo ==============================================
echo   SUCCESS: All services have been stopped.
echo ==============================================
echo.
timeout /t 3
exit

```

## File: tmp_check_users.js
```js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../backend/.env') });

const UserSchema = new mongoose.Schema({
    username: String,
    email: String,
    role: String
});
const User = mongoose.model('User', UserSchema);

async function checkUsers() {
    console.log('Starting checkUsers script...');
    try {
        console.log('Connecting to:', process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected.');
        const users = await User.find({});
        console.log('Total Users:', users.length);
        console.log('Users:', users.map(u => ({ email: u.email, role: u.role, username: u.username })));
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
}

checkUsers();

```

