const apiKeys = new Map();
// In production, store these in environment variables or database
apiKeys.set('dev-api-key-123', { name: 'Developer', role: 'admin' });
apiKeys.set('test-api-key-456', { name: 'Tester', role: 'user' });

const authenticateAPIKey = (req, res, next) => {
    const apiKey = req.header('X-API-Key');
    
    if (!apiKey) {
        return res.status(401).json({ error: 'API Key is required' });
    }
    
    const client = apiKeys.get(apiKey);
    if (!client) {
        return res.status(403).json({ error: 'Invalid API Key' });
    }
    
    req.client = client;
    next();
};

module.exports = { authenticateAPIKey, apiKeys };
