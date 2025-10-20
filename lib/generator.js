/**
 * Core UUID generation logic with cryptographic security
 */

const crypto = require('crypto');
const {
  getRandomNoun,
  getRandomAdjective,
  getRandomColor,
  capitalize
} = require('./dictionaries');
const { validateConfig } = require('./config');

/**
 * Generate a cryptographically secure random alphanumeric code
 * @param {number} length - Length of the code
 * @param {boolean} includeTimestamp - Whether to prepend timestamp
 * @returns {string} Random alphanumeric code
 */
function generateSecureCode(length, includeTimestamp = false) {
  // Generate random bytes
  const bytes = crypto.randomBytes(Math.ceil(length * 0.75));
  
  // Convert to hex and take required length
  // Using hex provides good entropy: each character is 4 bits
  // 6 characters = 24 bits = 16.7 million combinations
  // 8 characters = 32 bits = 4.3 billion combinations
  let code = bytes.toString('hex').substring(0, length);
  
  // Prepend timestamp if requested for guaranteed uniqueness
  if (includeTimestamp) {
    const timestamp = Date.now().toString(36); // Base36 for shorter representation
    code = timestamp + code;
  }
  
  return code;
}

/**
 * Generate words based on format and noun gender
 * @param {string} format - The format template
 * @param {string} gender - 'm' or 'f'
 * @param {string} separator - The separator to use for multi-word phrases
 * @param {boolean} urlFriendly - Convert special letters to ASCII
 * @returns {Array<string>} Array of words in correct order
 */
function generateWords(format, gender, separator, urlFriendly) {
  const words = [];
  
  switch (format) {
    case 'noun-code':
      // Just noun, no adjectives or colors
      break;
      
    case 'adjective-noun-code':
      words.push(capitalize(getRandomAdjective(gender), separator, urlFriendly));
      break;
      
    case 'color-noun-code':
      words.push(capitalize(getRandomColor(gender), separator, urlFriendly));
      break;
      
    case 'adjective-color-noun-code':
      words.push(capitalize(getRandomAdjective(gender), separator, urlFriendly));
      words.push(capitalize(getRandomColor(gender), separator, urlFriendly));
      break;
      
    default:
      throw new Error(`Unknown format: ${format}`);
  }
  
  return words;
}

/**
 * Generate a human-readable UUID in Latvian
 * @param {Object} options - Configuration options
 * @returns {string} Generated UUID
 */
function generate(options = {}) {
  const config = validateConfig(options);
  
  // Get a random noun (with gender)
  const noun = getRandomNoun();
  const nounWord = capitalize(noun.word, config.separator, config.urlFriendly);
  const gender = noun.gender;
  
  // Generate words based on format
  const words = generateWords(config.format, gender, config.separator, config.urlFriendly);
  
  // Add the noun
  words.push(nounWord);
  
  // Generate secure code
  const code = generateSecureCode(config.codeLength, config.includeTimestamp);
  
  // Combine everything
  return [...words, code].join(config.separator);
}

/**
 * Validate if a string matches the expected UUID format
 * @param {string} id - The ID to validate
 * @param {Object} options - Configuration options used to generate the ID
 * @returns {boolean} True if valid
 */
function validate(id, options = {}) {
  if (typeof id !== 'string' || !id) {
    return false;
  }
  
  const config = validateConfig(options);
  const parts = id.split(config.separator);
  
  // Determine minimum expected number of parts based on format
  // Note: Multi-word adjectives/colors (e.g., "Gaiši Zaļš") create additional parts
  let minParts;
  switch (config.format) {
    case 'noun-code':
      minParts = 2; // noun + code
      break;
    case 'adjective-noun-code':
    case 'color-noun-code':
      minParts = 3; // adjective/color + noun + code (can be more with multi-word adjectives/colors)
      break;
    case 'adjective-color-noun-code':
      minParts = 4; // adjective + color + noun + code (can be more with multi-word adjectives/colors)
      break;
    default:
      return false;
  }
  
  if (parts.length < minParts) {
    return false;
  }
  
  // Validate code part (last part should be alphanumeric)
  const code = parts[parts.length - 1];
  const codeRegex = /^[a-z0-9]+$/; // Changed to allow base36 characters for timestamps
  
  // If includeTimestamp is true, code will be longer
  const expectedMinLength = config.includeTimestamp ? config.codeLength + 8 : config.codeLength;
  
  if (!codeRegex.test(code) || code.length < config.codeLength) {
    return false;
  }
  
  // All parts except the last should start with a capital letter (word parts)
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (!part || part[0] !== part[0].toUpperCase()) {
      return false;
    }
  }
  
  return true;
}

/**
 * Parse a UUID into its component parts
 * @param {string} id - The ID to parse
 * @param {Object} options - Configuration options used to generate the ID
 * @returns {Object} Parsed components or null if invalid
 */
function parse(id, options = {}) {
  if (!validate(id, options)) {
    return null;
  }
  
  const config = validateConfig(options);
  const parts = id.split(config.separator);
  
  const result = {
    full: id,
    code: parts[parts.length - 1],
    words: parts.slice(0, -1)
  };
  
  // Add specific parts based on format
  switch (config.format) {
    case 'noun-code':
      result.noun = parts[0];
      break;
      
    case 'adjective-noun-code':
      result.adjective = parts[0];
      result.noun = parts[1];
      break;
      
    case 'color-noun-code':
      result.color = parts[0];
      result.noun = parts[1];
      break;
      
    case 'adjective-color-noun-code':
      result.adjective = parts[0];
      result.color = parts[1];
      result.noun = parts[2];
      break;
  }
  
  return result;
}

module.exports = {
  generate,
  validate,
  parse,
  generateSecureCode
};

