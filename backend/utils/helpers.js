// Hash generation
exports.generateHash = (str) => {
  const crypto = require('crypto');
  return crypto.createHash('sha256').update(str).digest('hex');
};

// Token generation
exports.generateToken = (length = 32) => {
  const crypto = require('crypto');
  return crypto.randomBytes(length).toString('hex');
};

// Calculate percentage
exports.calculatePercentage = (value, total) => {
  return total === 0 ? 0 : Math.round((value / total) * 100);
};

// Format date
exports.formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US');
};

// Sanitize object
exports.sanitize = (obj, fieldsToRemove = []) => {
  const sanitized = { ...obj };
  fieldsToRemove.forEach(field => delete sanitized[field]);
  return sanitized;
};
