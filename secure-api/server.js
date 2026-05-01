const express = require('express');
const helmet = require('helmet');
const { authenticateAPIKey } = require('./middleware/auth');
const { apiLimiter, strictLimiter } = require('./config/rateLimit');
const { corsMiddleware } = require('./config/cors');
const securityHeaders = require('./middleware/securityHeaders');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security Headers with CSP
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
                styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
                fontSrc: ["'self'", "https://fonts.gstatic.com"],
                imgSrc: ["'self'", "data:", "https:"],
                connectSrc: ["'self'"],
                frameAncestors: ["'none'"],
                formAction: ["'self'"],
                upgradeInsecureRequests: [],
            },
        },
        hsts: {
            maxAge: 31536000,
            includeSubDomains: true,
            preload: true,
        },
        referrerPolicy: { policy: "strict-origin-when-cross-origin" },
        frameguard: { action: "deny" },
        noSniff: true,
        xssFilter: true,
    })
);

// Custom security headers
app.use(securityHeaders);
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Apply rate limiting to all API routes
app.use('/api', apiLimiter);

// Serve static files
app.use(express.static('public'));

// Public route (no API key required)
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Protected routes (API key required)
app.use('/api/protected', authenticateAPIKey);

app.get('/api/protected/data', (req, res) => {
    res.json({
        message: `Welcome ${req.client.name}!`,
        data: { id: 1, info: 'Sensitive information' },
        timestamp: new Date().toISOString()
    });
});

app.post('/api/protected/login-attempt', strictLimiter, authenticateAPIKey, (req, res) => {
    res.json({ message: 'Login attempt recorded' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`🚀 Secure API running on port ${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔐 Protected endpoint: http://localhost:${PORT}/api/protected/data`);
    console.log(`🔑 Use API Key: X-API-Key: dev-api-key-123`);
});
