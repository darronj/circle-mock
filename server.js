const express = require('express');
const jsonServer = require('json-server');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { handleAuthToken, validateToken } = require('./middleware/auth');
const { formatResponse, handleErrors } = require('./middleware/response');

const app = express();
const PORT = process.env.PORT || 3000;

// Load database
const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth endpoint (before JSON Server and validation)
app.post('/api/v1/headless/auth_token', handleAuthToken(db));

// Apply response formatting to all subsequent routes
app.use(formatResponse);

// Apply JWT validation to Member API routes
app.use('/api/headless/v1/*', validateToken);

// Set up JSON Server
const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults();

// Load custom routes
const routesPath = path.join(__dirname, 'routes.json');
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
const rewriter = jsonServer.rewriter(routes);

// Custom middleware to handle query parameters and manual route rewriting
app.use((req, res, next) => {
  // Map Circle API query params to JSON Server params
  if (req.query.page) {
    req.query._page = req.query.page;
    delete req.query.page;
  }
  if (req.query.per_page) {
    req.query._limit = req.query.per_page;
    delete req.query.per_page;
  }
  if (req.query.sort) {
    req.query._sort = req.query.sort;
    delete req.query.sort;
  }

  // Manual URL rewriting for API routes (json-server rewriter doesn't handle query params well)
  if (req.path.startsWith('/api/headless/v1/')) {
    const originalPath = req.path;

    // Map routes manually
    if (req.path === '/api/headless/v1/home') {
      req.url = req.url.replace('/api/headless/v1/home', '/posts?_sort=created_at&_order=desc');
    } else if (req.path.match(/^\/api\/headless\/v1\/posts\/\d+\/comments$/)) {
      const postId = req.path.match(/\/posts\/(\d+)\//)[1];
      req.url = req.url.replace(req.path, `/comments?post_id=${postId}`);
    } else {
      // Generic mapping for other routes
      req.url = req.url.replace('/api/headless/v1/', '/');
    }
  }

  next();
});

// Apply JSON Server middleware
app.use(middlewares);

// Mount JSON Server router
app.use(router);

// Error handling (must be last)
app.use(handleErrors);

// Start server
app.listen(PORT, () => {
  console.log('🚀 Circle Mock API Server');
  console.log(`📡 Server running at http://localhost:${PORT}`);
  console.log(`\n📚 Available endpoints:`);
  console.log(`   POST   /api/v1/headless/auth_token - Get JWT tokens`);
  console.log(`   GET    /api/headless/v1/home - Home feed`);
  console.log(`   GET    /api/headless/v1/posts - List posts`);
  console.log(`   GET    /api/headless/v1/posts/:id - Get post`);
  console.log(`   POST   /api/headless/v1/posts - Create post`);
  console.log(`   GET    /api/headless/v1/comments - List comments`);
  console.log(`   GET    /api/headless/v1/events - List events`);
  console.log(`   GET    /api/headless/v1/notifications - List notifications`);
  console.log(`   GET    /api/headless/v1/members - List members`);
  console.log(`   GET    /api/headless/v1/spaces - List spaces`);
  console.log(`\n💡 Use npm run dev for auto-reload during development`);
});
