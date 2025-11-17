const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'mock-secret-key';
const TOKEN_EXPIRY = process.env.TOKEN_EXPIRY || '1h';
const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY || '30d';
const COMMUNITY_ID = process.env.COMMUNITY_ID || 'mock-community-12345';

/**
 * Generate JWT access and refresh tokens for a member
 */
function generateTokens(member) {
  const payload = {
    member_id: member.id,
    email: member.email,
    community_id: COMMUNITY_ID,
    role: member.role
  };

  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
  const refreshToken = jwt.sign(payload, JWT_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRY });

  return {
    access_token: accessToken,
    refresh_token: refreshToken,
    community_member_id: member.id,
    community_id: COMMUNITY_ID
  };
}

/**
 * Handle auth token endpoint
 * POST /api/v1/headless/auth_token
 */
function handleAuthToken(db) {
  return (req, res) => {
    try {
      // Check for Bearer token (mock - accept any for demo)
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          error: {
            message: 'Missing or invalid authorization header',
            code: 'UNAUTHORIZED'
          }
        });
      }

      // Extract member identifier from request body
      const { email, community_member_id, sso_id } = req.body;

      if (!email && !community_member_id && !sso_id) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Must provide email, community_member_id, or sso_id',
            code: 'INVALID_REQUEST'
          }
        });
      }

      // Find member in database
      let member;
      if (email) {
        member = db.members.find(m => m.email === email);
      } else if (community_member_id) {
        member = db.members.find(m => m.id === parseInt(community_member_id));
      } else if (sso_id) {
        member = db.members.find(m => m.sso_id === sso_id);
      }

      if (!member) {
        return res.status(404).json({
          success: false,
          error: {
            message: 'Member not found',
            code: 'MEMBER_NOT_FOUND'
          }
        });
      }

      // Generate and return tokens
      const tokens = generateTokens(member);

      return res.status(200).json({
        success: true,
        ...tokens
      });

    } catch (error) {
      console.error('Auth error:', error);
      return res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error',
          code: 'SERVER_ERROR'
        }
      });
    }
  };
}

/**
 * Middleware to validate JWT on Member API requests
 */
function validateToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'Missing or invalid authorization header',
          code: 'UNAUTHORIZED'
        }
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.member = decoded; // Attach member info to request
      next();
    } catch (jwtError) {
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          error: {
            message: 'Token expired',
            code: 'TOKEN_EXPIRED'
          }
        });
      }

      return res.status(401).json({
        success: false,
        error: {
          message: 'Invalid token',
          code: 'INVALID_TOKEN'
        }
      });
    }

  } catch (error) {
    console.error('Token validation error:', error);
    return res.status(500).json({
      success: false,
      error: {
        message: 'Internal server error',
        code: 'SERVER_ERROR'
      }
    });
  }
}

module.exports = {
  generateTokens,
  handleAuthToken,
  validateToken
};
