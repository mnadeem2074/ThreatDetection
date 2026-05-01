# 🔒 ThreatDetection - Advanced Web Security Implementation

## Week 4: Advanced Threat Detection & Web Security Enhancements

### 📋 Project Overview
This project demonstrates enterprise-grade security measures for web applications including intrusion detection, API security hardening, and security headers implementation.

### 🛡️ Security Features Implemented

| Feature | Status | Description |
|---------|--------|-------------|
| Fail2Ban Intrusion Detection | ✅ | Real-time monitoring & auto IP banning |
| API Key Authentication | ✅ | Role-based access control |
| Rate Limiting | ✅ | 100 requests/15min (general), 10/5min (strict) |
| CORS Configuration | ✅ | Restricted to authorized origins |
| CSP Headers | ✅ | Prevents XSS and script injections |
| HSTS | ✅ | Enforces HTTPS connections |
| X-Frame-Options | ✅ | Prevents clickjacking attacks |

### 🚀 Quick Start

\`\`\`bash
# Clone the repository
git clone https://github.com/mnadeem2074/ThreatDetection.git
cd ThreatDetection/secure-api
# Install dependencies
npm install
# Start the server
npm run dev
\`\`\`

### 📡 Testing the API

\`\`\`bash
# Public endpoint (no authentication)
curl http://localhost:3000/api/health
# Protected endpoint (with API key)
curl -H "X-API-Key: dev-api-key-123" http://localhost:3000/api/protected/data
# Check security headers
curl -I http://localhost:3000/api/health
\`\`\`

### 🔑 Test API Keys

| API Key | Role | Access Level |
|---------|------|--------------|
| `dev-api-key-123` | Developer | Admin |
| `test-api-key-456` | Tester | User |

### 📁 Project Structure

\`\`\`
ThreatDetection/
├── README.md
├── .gitignore
├── secure-api/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── middleware/
│   │   ├── auth.js
│   │   └── securityHeaders.js
│   ├── config/
│   │   ├── rateLimit.js
│   │   └── cors.js
│   └── public/
│       └── index.html
\`\`\`

### ✅ Security Headers Verified

- Content-Security-Policy (CSP)
- Strict-Transport-Security (HSTS)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- RateLimit headers

### 📝 Author
**DevelopersHub Corporation Internship Program**

### 📅 Date
Week 4 - Advanced Threat Detection & Web Security Enhancements
