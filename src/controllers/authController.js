import jwt from 'jsonwebtoken';
import { successResponse, errorResponse } from '../utils/response.js';
import logger from '../utils/logger.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// @desc    Google OAuth callback
// @route   GET /api/v1/auth/google/callback
// @access  Public
export const googleCallback = async (req, res) => {
  try {
    const token = generateToken(req.user._id);
    const redirectUrl = `${process.env.CLIENT_URL}/auth/callback?token=${token}&role=${req.user.role}`;
    res.redirect(redirectUrl);
  } catch (error) {
    logger.error('Google callback error:', error);
    res.redirect(`${process.env.CLIENT_URL}/auth/error`);
  }
};

// @desc    Get current user
// @route   GET /api/v1/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    successResponse(res, {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        avatar: req.user.avatar,
        role: req.user.role,
      }
    }, 'User retrieved successfully');
  } catch (error) {
    logger.error('Get me error:', error);
    errorResponse(res, 'Error fetching user data');
  }
};

// @desc    Logout user
// @route   POST /api/v1/auth/logout
// @access  Private
export const logout = async (req, res) => {
  try {
    req.logout((err) => {
      if (err) {
        return errorResponse(res, 'Logout failed');
      }
      successResponse(res, null, 'Logged out successfully');
    });
  } catch (error) {
    logger.error('Logout error:', error);
    errorResponse(res, 'Logout failed');
  }
};
