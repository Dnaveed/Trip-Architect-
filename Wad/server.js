const express = require('express');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('Wad'));

// Path to users data file
const usersFilePath = path.join(__dirname, 'Wad', 'data', 'users.json');

// Store OTPs and users temporarily (in production, use a proper database)
const otpStore = new Map();
const userStore = new Map();

// Create a transporter using Gmail SMTP
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'dnaveed2005@gmail.com', // Replace with your Gmail address
        pass: 'takt blxh gpku zmac'     // Replace with your Gmail App Password
    }
});

// Verify transporter configuration
transporter.verify(function(error, success) {
    if (error) {
        console.error('Error verifying transporter:', error);
    } else {
        console.log('Server is ready to send emails');
    }
});

// Helper function to read users data
function readUsersData() {
    try {
        const data = fs.readFileSync(usersFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { users: [] };
    }
}

// Helper function to write users data
function writeUsersData(data) {
    try {
        fs.writeFileSync(usersFilePath, JSON.stringify(data, null, 4));
        return true;
    } catch (error) {
        console.error('Error writing users data:', error);
        return false;
    }
}

// Generate and send OTP
app.post('/send-otp', async (req, res) => {
    const { email } = req.body;
    
    if (!email) {
        return res.status(400).json({ success: false, error: 'Email is required' });
    }
    
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    
    // Store OTP with timestamp
    otpStore.set(email, {
        otp: otp.toString(),
        timestamp: Date.now()
    });
    
    // Email content
    const mailOptions = {
        from: '"Trip Architect" <dnaveed2005@gmail.com>',
        to: email,
        subject: 'Your OTP for Trip Architect Payment',
        text: `Your OTP for payment verification is: ${otp}\n\nThis OTP will expire in 5 minutes.`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #2d3748;">Trip Architect Payment Verification</h2>
                <p>Your OTP for payment verification is:</p>
                <div style="background-color: #f7fafc; padding: 20px; text-align: center; margin: 20px 0;">
                    <h1 style="color: #e53e3e; margin: 0;">${otp}</h1>
                </div>
                <p style="color: #718096; font-size: 14px;">This OTP will expire in 5 minutes.</p>
                <p style="color: #718096; font-size: 14px;">If you didn't request this OTP, please ignore this email.</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: 'OTP sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to send OTP',
            details: error.message 
        });
    }
});

// Verify OTP
app.post('/verify-otp', (req, res) => {
    const { email, otp } = req.body;
    
    if (!email || !otp) {
        return res.status(400).json({ success: false, error: 'Email and OTP are required' });
    }
    
    const storedData = otpStore.get(email);
    
    if (!storedData) {
        return res.status(400).json({ success: false, error: 'No OTP found for this email' });
    }
    
    // Check if OTP has expired (5 minutes)
    const now = Date.now();
    const fiveMinutes = 5 * 60 * 1000;
    if (now - storedData.timestamp > fiveMinutes) {
        otpStore.delete(email);
        return res.status(400).json({ success: false, error: 'OTP has expired' });
    }
    
    // Verify OTP
    if (storedData.otp === otp.toString()) {
        otpStore.delete(email); // Clear the OTP after successful verification
        return res.json({ success: true, message: 'OTP verified successfully' });
    } else {
        return res.status(400).json({ success: false, error: 'Invalid OTP' });
    }
});

// Register endpoint
app.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        // Validate input
        if (!username || !email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        // Read existing users
        const data = readUsersData();
        
        // Check if user already exists
        const userExists = data.users.some(user => 
            user.email === email || user.username === username
        );
        
        if (userExists) {
            return res.status(400).json({ 
                success: false, 
                message: 'User already exists' 
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = {
            id: Date.now().toString(),
            username,
            email,
            password: hashedPassword,
            createdAt: new Date().toISOString()
        };
        
        // Add user to data
        data.users.push(newUser);
        
        // Save updated data
        if (writeUsersData(data)) {
            res.status(201).json({ 
                success: true, 
                message: 'User registered successfully' 
            });
        } else {
            throw new Error('Failed to save user data');
        }
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error registering user' 
        });
    }
});

// Login endpoint
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Validate input
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email and password are required' 
            });
        }

        // Read users data
        const data = readUsersData();
        
        // Find user
        const user = data.users.find(user => user.email === email);
        
        if (!user) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid credentials' 
            });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(password, user.password);
        
        if (!passwordMatch) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid credentials' 
            });
        }

        // Return user data (excluding password)
        const { password: _, ...userData } = user;
        res.json({ 
            success: true, 
            message: 'Login successful',
            user: userData
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error during login' 
        });
    }
});

// Basic route for the home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
}); 