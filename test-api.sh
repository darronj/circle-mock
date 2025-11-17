#!/bin/bash

echo "🧪 Testing Circle Mock API"
echo "=========================="
echo ""

BASE_URL="http://localhost:3000"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Test 1: Health check
echo "Test 1: Health check"
RESPONSE=$(curl -s "$BASE_URL/health")
if echo "$RESPONSE" | grep -q '"status":"ok"'; then
  echo -e "${GREEN}✓ Health check passed${NC}"
else
  echo -e "${RED}✗ Health check failed${NC}"
fi
echo ""

# Test 2: Get auth token
echo "Test 2: Get auth token"
AUTH_RESPONSE=$(curl -s -X POST "$BASE_URL/api/v1/headless/auth_token" \
  -H "Authorization: Bearer mock-token" \
  -H "Content-Type: application/json" \
  -d '{"email":"sarah.johnson@example.com"}')

ACCESS_TOKEN=$(echo "$AUTH_RESPONSE" | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4)

if [ -n "$ACCESS_TOKEN" ]; then
  echo -e "${GREEN}✓ Auth token received${NC}"
  echo "Token: ${ACCESS_TOKEN:0:50}..."
else
  echo -e "${RED}✗ Auth token failed${NC}"
  echo "Response: $AUTH_RESPONSE"
fi
echo ""

# Test 3: Get posts (authenticated)
echo "Test 3: Get posts (requires auth)"
POSTS_RESPONSE=$(curl -s "$BASE_URL/api/headless/v1/posts" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

if echo "$POSTS_RESPONSE" | grep -q '"success":true'; then
  echo -e "${GREEN}✓ Posts retrieved successfully${NC}"
  POST_COUNT=$(echo "$POSTS_RESPONSE" | grep -o '"id"' | wc -l | xargs)
  echo "Found $POST_COUNT posts"
else
  echo -e "${RED}✗ Posts retrieval failed${NC}"
  echo "Response: $POSTS_RESPONSE"
fi
echo ""

# Test 4: Get specific post
echo "Test 4: Get specific post"
POST_RESPONSE=$(curl -s "$BASE_URL/api/headless/v1/posts/1" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

if echo "$POST_RESPONSE" | grep -q '"success":true'; then
  echo -e "${GREEN}✓ Single post retrieved${NC}"
else
  echo -e "${RED}✗ Single post retrieval failed${NC}"
fi
echo ""

# Test 5: Get spaces
echo "Test 5: Get spaces"
SPACES_RESPONSE=$(curl -s "$BASE_URL/api/headless/v1/spaces" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

if echo "$SPACES_RESPONSE" | grep -q '"success":true'; then
  echo -e "${GREEN}✓ Spaces retrieved successfully${NC}"
else
  echo -e "${RED}✗ Spaces retrieval failed${NC}"
fi
echo ""

# Test 6: Get events
echo "Test 6: Get events"
EVENTS_RESPONSE=$(curl -s "$BASE_URL/api/headless/v1/events" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

if echo "$EVENTS_RESPONSE" | grep -q '"success":true'; then
  echo -e "${GREEN}✓ Events retrieved successfully${NC}"
else
  echo -e "${RED}✗ Events retrieval failed${NC}"
fi
echo ""

# Test 7: Test without auth (should fail)
echo "Test 7: Request without auth (should fail)"
NO_AUTH_RESPONSE=$(curl -s "$BASE_URL/api/headless/v1/posts")

if echo "$NO_AUTH_RESPONSE" | grep -q '"code":"UNAUTHORIZED"'; then
  echo -e "${GREEN}✓ Auth validation working${NC}"
else
  echo -e "${RED}✗ Auth validation not working${NC}"
fi
echo ""

# Test 8: Pagination
echo "Test 8: Pagination"
PAGE_RESPONSE=$(curl -s "$BASE_URL/api/headless/v1/posts?page=1&per_page=2" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

if echo "$PAGE_RESPONSE" | grep -q '"per_page":2'; then
  echo -e "${GREEN}✓ Pagination working${NC}"
else
  echo -e "${RED}✗ Pagination not working${NC}"
fi
echo ""

echo "=========================="
echo "✅ Testing complete"
