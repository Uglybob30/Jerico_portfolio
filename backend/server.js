const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.send('Portfolio Backend is running...');
});

// Contact Form Route
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    console.log('Received message:', { name, email, message });

    // Basic Validation
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    try {
        // Setup Nodemailer transporter
        // You'll need to add these to Render's environment variables
        const transporter = nodemailer.createTransport({
            service: 'gmail', // or your preferred service
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: email,
            to: process.env.EMAIL_RECEIVER || process.env.EMAIL_USER,
            subject: `New Portfolio Message from ${name}`,
            text: `You have a new message from ${name} (${email}):\n\n${message}`
        };

        // If environment variables are set, send the email
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            await transporter.sendMail(mailOptions);
            return res.json({ success: true, message: 'Message sent successfully!' });
        } else {
            // If not set, just log it (useful for initial setup/testing on Render)
            console.warn('EMAIL_USER or EMAIL_PASS not set. Message logged but not emailed.');
            return res.json({ 
                success: true, 
                message: 'Message received by server (Email not configured yet).' 
            });
        }
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, message: 'Failed to send message.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
