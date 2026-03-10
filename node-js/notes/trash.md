# Node.js & Express.js Comprehensive Guide

## Getting Started with Express and Node.js

### What is Node.js?
Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine that allows you to run JavaScript on the server side.

### Setting Up Node.js Project
```bash
# Initialize a new Node.js project
npm init -y

# Install Express
npm install express
```

### Basic Express Server
```javascript
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

### Key Concepts:
- **Server Creation**: `express()` creates an Express application
- **Routes**: Define endpoints with HTTP methods (GET, POST, PUT, DELETE)
- **Request/Response**: `req` (incoming request) and `res` (outgoing response) objects
- **Listening**: `app.listen()` starts the server

---

## How Versioning Works in Node.js

### Semantic Versioning (SemVer)
Node.js packages follow **MAJOR.MINOR.PATCH** format:
- **MAJOR**: Breaking changes (incompatible API)
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

### Version Ranges in package.json
```json
{
  "dependencies": {
    "express": "^4.18.2",  // Caret: updates MINOR and PATCH
    "lodash": "~4.17.21",  // Tilde: updates PATCH only
    "axios": "1.6.0",      // Exact version
    "mongoose": ">=5.0.0 <6.0.0"  // Range
  }
}
```

### npm Commands for Version Management
```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Install specific version
npm install package@version

# View package versions
npm view package versions
```

### Node.js Version Management Tools
- **nvm** (Node Version Manager) - for macOS/Linux
- **nvm-windows** - for Windows
- **fnm** - Fast Node Manager (cross-platform)

---

## What is REST API?

### REST (Representational State Transfer)
REST is an architectural style for designing networked applications that use HTTP protocol.

### Key Principles of REST:
1. **Stateless**: Each request contains all information needed
2. **Client-Server**: Separation of concerns
3. **Cacheable**: Responses must define themselves as cacheable or not
4. **Uniform Interface**: Consistent resource identification and manipulation
5. **Layered System**: Client doesn't know if connected to end server or intermediary
6. **Code on Demand (optional)**: Server can extend client functionality

### RESTful Constraints:
- Resources identified by URIs
- Standard HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Use of proper HTTP status codes
- Stateless communication

### REST vs RESTful:
- **REST**: The architectural style
- **RESTful**: Implementation that follows REST principles

---

## Building REST APIs Using Node and Express.js

### Project Structure
```
project/
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── app.js
├── package.json
└── .env
```

### Complete REST API Example
```javascript
const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// In-memory database simulation
let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

// GET all users
app.get('/api/users', (req, res) => {
    res.status(200).json(users);
});

// GET single user
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
});

// POST create user
app.post('/api/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        email: req.body.email
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT update user
app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    
    res.status(200).json(user);
});

// DELETE user
app.delete('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    
    users.splice(index, 1);
    res.status(204).send();
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

### Best Practices:
1. **Use meaningful endpoint names** (plural nouns for resources)
2. **Implement proper error handling**
3. **Add validation for inputs**
4. **Use environment variables for configuration**
5. **Implement authentication/authorization**
6. **Add rate limiting**
7. **Implement logging**
8. **Write API documentation**

---

## Introduction to Postman for REST APIs

### What is Postman?
Postman is a collaboration platform for API development that allows you to:
- Test APIs
- Document APIs
- Mock APIs
- Monitor APIs

### Key Features:

#### 1. **Creating Requests**
- **GET**: Retrieve data
- **POST**: Create new resource
- **PUT**: Update entire resource
- **PATCH**: Partial update
- **DELETE**: Remove resource

#### 2. **Environment Variables**
```javascript
// Set environment variables
{{base_url}}/api/users
{{token}} = "Bearer eyJhbGciOiJ..."
```

#### 3. **Collections**
- Group related API requests
- Share with team members
- Run collections as test suites

#### 4. **Testing and Automation**
```javascript
// Postman Test Script
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response time is less than 200ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(200);
});
```

#### 5. **API Documentation**
- Auto-generate documentation
- Add descriptions and examples
- Publish documentation

#### 6. **Workspaces**
- Personal, team, or public workspaces
- Collaborate in real-time
- Version control

### Common Postman Workflow:
1. Create new request
2. Set method and URL
3. Add headers (Content-Type, Authorization)
4. Add request body (for POST/PUT)
5. Send request
6. View response
7. Write tests
8. Save to collection

---

## Express Middleware

### What is Middleware?
Middleware functions are functions that have access to:
- Request object (`req`)
- Response object (`res`)
- Next middleware function (`next`)

### Types of Middleware:

#### 1. **Application-level Middleware**
```javascript
// Logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

// Specific route middleware
app.use('/api', (req, res, next) => {
    console.log('API route accessed');
    next();
});
```

#### 2. **Router-level Middleware**
```javascript
const router = express.Router();

router.use((req, res, next) => {
    console.log('Router middleware');
    next();
});

router.get('/users', (req, res) => {
    res.send('User list');
});
```

#### 3. **Error-handling Middleware**
```javascript
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        error: 'Something went wrong!',
        message: err.message 
    });
});
```

#### 4. **Built-in Middleware**
```javascript
app.use(express.json());        // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded
app.use(express.static('public')); // Serve static files
```

#### 5. **Third-party Middleware**
```javascript
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

app.use(cors());          // Enable CORS
app.use(helmet());        // Security headers
app.use(morgan('combined')); // HTTP request logging
```

### Custom Middleware Example:
```javascript
// Authentication middleware
const authenticate = (req, res, next) => {
    const token = req.headers.authorization;
    
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    
    // Verify token
    const isValid = verifyToken(token);
    
    if (!isValid) {
        return res.status(403).json({ error: 'Invalid token' });
    }
    
    req.user = getUserFromToken(token);
    next();
};

// Usage
app.get('/api/profile', authenticate, (req, res) => {
    res.json({ user: req.user });
});
```

### Middleware Execution Order:
```javascript
// Order matters!
app.use(morgan('dev'));      // 1. Logging
app.use(helmet());           // 2. Security
app.use(cors());             // 3. CORS
app.use(express.json());     // 4. Parse JSON
app.use('/api', apiRoutes);  // 5. Routes
app.use(errorHandler);       // 6. Error handling (last!)
```

---

## What are HTTP Headers in APIs?

### HTTP Headers Overview
HTTP headers are key-value pairs sent in requests and responses that provide metadata about the HTTP transaction.

### Types of Headers:

#### 1. **Request Headers**
```http
GET /api/users HTTP/1.1
Host: api.example.com
User-Agent: Mozilla/5.0
Accept: application/json
Authorization: Bearer token123
Content-Type: application/json
Accept-Encoding: gzip, deflate
Cache-Control: no-cache
```

#### 2. **Response Headers**
```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 1024
Cache-Control: max-age=3600
ETag: "abc123"
Access-Control-Allow-Origin: *
Set-Cookie: sessionId=abc123; Path=/
```

#### 3. **Common Header Categories**

**Authentication:**
- `Authorization`: Bearer token, Basic auth
- `WWW-Authenticate`: Challenge for authentication

**CORS (Cross-Origin Resource Sharing):**
- `Access-Control-Allow-Origin`
- `Access-Control-Allow-Methods`
- `Access-Control-Allow-Headers`
- `Access-Control-Allow-Credentials`

**Caching:**
- `Cache-Control`: no-cache, max-age, public/private
- `ETag`: Entity tag for cache validation
- `Last-Modified`: Resource modification timestamp

**Content:**
- `Content-Type`: MIME type (application/json, text/html)
- `Content-Length`: Size of response body
- `Content-Encoding`: gzip, deflate

**Security:**
- `X-Frame-Options`: Clickjacking protection
- `X-Content-Type-Options`: Prevent MIME sniffing
- `Strict-Transport-Security`: HTTPS enforcement

### Setting Headers in Express:
```javascript
// Set headers for all responses
app.use((req, res, next) => {
    res.setHeader('X-Powered-By', 'Express');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
});

// Set headers for specific response
app.get('/api/data', (req, res) => {
    res.set({
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600'
    });
    res.json({ data: 'test' });
});
```

### Important Security Headers:
```javascript
const helmet = require('helmet');
app.use(helmet());

// Helmet sets these headers automatically:
// X-DNS-Prefetch-Control: off
// X-Frame-Options: SAMEORIGIN
// Strict-Transport-Security: max-age=15552000; includeSubDomains
// X-Download-Options: noopen
// X-Content-Type-Options: nosniff
// Referrer-Policy: no-referrer
// X-XSS-Protection: 1; mode=block
```

---

## HTTP Status Codes

### Status Code Categories:
- **1xx**: Informational
- **2xx**: Success
- **3xx**: Redirection
- **4xx**: Client Error
- **5xx**: Server Error

### Most Common Status Codes:

#### 2xx Success
- **200 OK**: Standard successful response
- **201 Created**: Resource created successfully
- **204 No Content**: Success but no content to return

#### 3xx Redirection
- **301 Moved Permanently**: Resource has new permanent URL
- **302 Found**: Temporary redirection
- **304 Not Modified**: Cached version is still valid

#### 4xx Client Errors
- **400 Bad Request**: Malformed request
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: Authenticated but not authorized
- **404 Not Found**: Resource doesn't exist
- **405 Method Not Allowed**: HTTP method not supported
- **409 Conflict**: Resource conflict
- **422 Unprocessable Entity**: Semantic errors in request
- **429 Too Many Requests**: Rate limiting

#### 5xx Server Errors
- **500 Internal Server Error**: Generic server error
- **501 Not Implemented**: Method not implemented
- **502 Bad Gateway**: Invalid response from upstream
- **503 Service Unavailable**: Server temporarily unavailable
- **504 Gateway Timeout**: Upstream server timeout

### Using Status Codes in Express:
```javascript
// Success responses
res.status(200).json({ data: 'success' });
res.status(201).json({ id: 123, name: 'New Item' });
res.status(204).send();

// Error responses
res.status(400).json({ error: 'Invalid input' });
res.status(401).json({ error: 'Authentication required' });
res.status(404).json({ error: 'Resource not found' });
res.status(500).json({ error: 'Internal server error' });

// Custom error handling
app.use((err, req, res, next) => {
    if (err.name === 'ValidationError') {
        return res.status(422).json({
            error: 'Validation failed',
            details: err.errors
        });
    }
    
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            error: 'Invalid token'
        });
    }
    
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});
```

### REST API Status Code Best Practices:
1. **Use appropriate status codes** for each operation
2. **Return consistent error formats**
3. **Include helpful error messages** (avoid exposing sensitive info)
4. **Document your API's status codes**
5. **Use 429 for rate limiting**
6. **Use 503 for maintenance mode**

### Complete Error Response Example:
```javascript
// Standard error response format
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": {
      "email": "Must be a valid email address"
    },
    "timestamp": "2024-01-01T12:00:00Z",
    "path": "/api/users",
    "requestId": "req_123456"
  }
}
```

---

## Summary Checklist

### Setup & Basics:
- [ ] Install Node.js and npm
- [ ] Initialize project with `npm init`
- [ ] Install Express.js
- [ ] Create basic server
- [ ] Understand versioning in package.json

### REST API Development:
- [ ] Design RESTful endpoints
- [ ] Implement CRUD operations
- [ ] Use proper HTTP methods
- [ ] Set correct status codes
- [ ] Structure project properly

### Tools & Testing:
- [ ] Install and use Postman
- [ ] Create collections and environments
- [ ] Write API tests
- [ ] Document your API

### Middleware:
- [ ] Understand middleware concept
- [ ] Use built-in middleware
- [ ] Implement custom middleware
- [ ] Add third-party middleware
- [ ] Handle errors properly

### Headers & Security:
- [ ] Set appropriate headers
- [ ] Implement CORS
- [ ] Add security headers
- [ ] Handle authentication headers
- [ ] Configure caching headers

### Best Practices:
- [ ] Validate inputs
- [ ] Handle errors gracefully
- [ ] Implement logging
- [ ] Add rate limiting
- [ ] Secure sensitive data
- [ ] Write clear documentation

---

## Additional Resources
- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/en/docs/)
- [HTTP Status Codes](https://httpstatuses.com/)
- [REST API Tutorial](https://restfulapi.net/)
- [Postman Learning Center](https://learning.postman.com/)

This guide provides comprehensive coverage of building REST APIs with Node.js and Express.js. Start with the basics and progressively implement more advanced features as needed.