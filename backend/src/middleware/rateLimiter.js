import rateLimit from "express-rate-limit";

// ======================================
// Authentication Rate Limiter
// ======================================

export const authLimiter = rateLimit({

  windowMs: 15 * 60 * 1000, // 15 minutes

  max: 10,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many authentication attempts. Please try again later.",
  },

});

// ======================================
// AI Rate Limiter
// ======================================

export const aiLimiter = rateLimit({

  windowMs: 15 * 60 * 1000,

  max: 30,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many AI requests. Please try again later.",
  },

});