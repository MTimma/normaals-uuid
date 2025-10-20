/**
 * Configuration management for lv-friendly-uuid
 */

const defaultConfig = {
  format: 'adjective-noun-code',
  separator: '-',
  codeLength: 6,
  wordCount: 2,
  urlFriendly: false,
  includeTimestamp: false
};

/**
 * Validates configuration options
 * @param {Object} options - User provided options
 * @returns {Object} Validated configuration
 */
function validateConfig(options = {}) {
  const config = { ...defaultConfig, ...options };

  // Validate format
  const validFormats = [
    'adjective-noun-code',
    'color-noun-code',
    'adjective-color-noun-code',
    'noun-code'
  ];
  
  if (!validFormats.includes(config.format)) {
    throw new Error(`Invalid format. Must be one of: ${validFormats.join(', ')}`);
  }

  // Validate separator
  if (typeof config.separator !== 'string') {
    throw new Error('Separator must be a string');
  }

  // Validate codeLength
  if (typeof config.codeLength !== 'number' || config.codeLength < 4 || config.codeLength > 32) {
    throw new Error('codeLength must be a number between 4 and 32');
  }

  // Validate wordCount
  if (typeof config.wordCount !== 'number' || config.wordCount < 1) {
    throw new Error('wordCount must be a positive number');
  }

  // Validate urlFriendly
  if (typeof config.urlFriendly !== 'boolean') {
    throw new Error('urlFriendly must be a boolean');
  }

  // Validate includeTimestamp
  if (typeof config.includeTimestamp !== 'boolean') {
    throw new Error('includeTimestamp must be a boolean');
  }

  return config;
}

/**
 * Get default configuration
 * @returns {Object} Default configuration object
 */
function getDefaultConfig() {
  return { ...defaultConfig };
}

module.exports = {
  defaultConfig,
  validateConfig,
  getDefaultConfig
};

