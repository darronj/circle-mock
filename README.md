# Circle Mock API

A mock implementation of Circle.so's Headless API for demo and prototyping purposes. Built with JSON Server and Express middleware to provide realistic JWT authentication and API responses.

## Features

- ✅ JWT-based authentication matching Circle's flow
- ✅ Realistic sample data (members, posts, comments, events, spaces, notifications)
- ✅ RESTful endpoints for all core Member API resources
- ✅ Pagination, filtering, and sorting support
- ✅ Proper error handling and response formatting
- ✅ CORS enabled for browser testing

## Quick Start

### Installation

```bash
npm install
```

### Generate Mock Data

```bash
npm run seed
```

### Start Server

```bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```

Server will start at `http://localhost:3000`

## Usage

### 1. Authenticate

Get JWT tokens by posting to the auth endpoint:

```bash
curl -X POST http://localhost:3000/api/v1/headless/auth_token \
  -H "Authorization: Bearer any-key-works-for-mock" \
  -H "Content-Type: application/json" \
  -d '{"email":"sarah.johnson@example.com"}'
```

Response:
```json
{
  "success": true,
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc...",
  "community_member_id": 1,
  "community_id": "mock-community-12345"
}
```

### 2. Use Member API

Include the access token in subsequent requests:

```bash
curl http://localhost:3000/api/headless/v1/posts \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Available Endpoints

### Auth API

- `POST /api/v1/headless/auth_token` - Get JWT tokens

### Member API

All Member API endpoints require `Authorization: Bearer <access_token>` header.

**Posts:**
- `GET /api/headless/v1/home` - Home feed (sorted posts)
- `GET /api/headless/v1/posts` - List all posts
- `GET /api/headless/v1/posts/:id` - Get specific post
- `POST /api/headless/v1/posts` - Create new post
- `PUT /api/headless/v1/posts/:id` - Update post
- `DELETE /api/headless/v1/posts/:id` - Delete post

**Comments:**
- `GET /api/headless/v1/comments` - List all comments
- `GET /api/headless/v1/posts/:id/comments` - Get comments for a post
- `POST /api/headless/v1/comments` - Create comment

**Events:**
- `GET /api/headless/v1/events` - List events
- `GET /api/headless/v1/events/:id` - Get specific event

**Notifications:**
- `GET /api/headless/v1/notifications` - List notifications
- `GET /api/headless/v1/notifications/:id` - Get specific notification

**Members:**
- `GET /api/headless/v1/members` - List members
- `GET /api/headless/v1/members/:id` - Get member profile

**Spaces:**
- `GET /api/headless/v1/spaces` - List spaces
- `GET /api/headless/v1/spaces/:id` - Get specific space

## Query Parameters

### Pagination
- `page` - Page number (default: 1)
- `per_page` - Items per page (default: 20)

Example: `/api/headless/v1/posts?page=2&per_page=10`

### Filtering
Filter by any field in the resource:

Example: `/api/headless/v1/posts?space_id=1&status=published`

### Sorting
- `sort` - Field to sort by
- `order` - Sort direction (asc/desc)

Example: `/api/headless/v1/posts?sort=created_at&order=desc`

### Full-text Search
- `q` - Search query

Example: `/api/headless/v1/posts?q=community`

## Sample Members

Use these emails for authentication:

- sarah.johnson@example.com (admin)
- michael.chen@example.com (member)
- emily.r@example.com (member)
- james.w@example.com (moderator)
- aisha.p@example.com (member)

## Testing

Run the included test script:

```bash
# Make sure server is running first
npm start

# In another terminal
./test-api.sh
```

## Configuration

Edit `.env` to customize:

```env
PORT=3000
JWT_SECRET=mock-secret-key-for-demo-purposes
TOKEN_EXPIRY=1h
REFRESH_TOKEN_EXPIRY=30d
COMMUNITY_ID=mock-community-12345
```

## Project Structure

```
circle-mock-api/
├── server.js              # Main Express server
├── db.json                # JSON Server database
├── routes.json            # API route mappings
├── middleware/
│   ├── auth.js           # JWT authentication
│   └── response.js       # Response formatting
├── data/
│   └── seed-data.js      # Mock data generator
├── test-api.sh           # Testing script
├── .env                  # Configuration
└── package.json
```

## Mock Limitations

This is a mock API for demo purposes:

- ⚠️ Any Bearer token accepted for auth endpoint
- ⚠️ Tokens don't actually expire during demos
- ⚠️ No rate limiting enforced
- ⚠️ Data resets on server restart
- ⚠️ No webhook or real-time features

## Development

### Regenerate Mock Data

```bash
npm run seed
```

### Add More Data

Edit `data/seed-data.js` and add more entries to the arrays, then run `npm run seed`.

### Add New Endpoints

1. Add route mapping to `routes.json`
2. Add corresponding data structure to `db.json`
3. Restart server

## License

MIT
