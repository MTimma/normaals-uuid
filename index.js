/**
 * normaals-uuid
 * Generate human-readable UUIDs with Latvian words and cryptographically secure uniqueness
 */

const { generate, validate, parse } = require('./lib/generator');
const { getDefaultConfig } = require('./lib/config');

module.exports = {
  /**
   * Generate a new human-readable UUID
   * @param {Object} options - Configuration options
   * @param {string} [options.format='adjective-noun-code'] - Format template
   * @param {string} [options.separator='-'] - Separator character
   * @param {number} [options.codeLength=6] - Length of the random code
   * @param {boolean} [options.urlFriendly=false] - Convert special letters to ASCII
   * @param {boolean} [options.includeTimestamp=false] - Include timestamp for guaranteed uniqueness
   * @returns {string} Generated UUID
   * 
   * @example
   * const lvUuid = require('normaals-uuid');
   * 
   * // Default format (with Latvian letters)
   * lvUuid.generate(); // "Zaļš-Gurķis-a3b5c7"
   * 
   * // URL-friendly format (without special letters)
   * lvUuid.generate({ urlFriendly: true }); // "Zals-Gurkis-a3b5c7"
   * 
   * // Timestamp for guaranteed uniqueness
   * lvUuid.generate({ includeTimestamp: true }); // "Zaļš-Gurķis-lkj8a3b5c7"
   * 
   * // Custom format
   * lvUuid.generate({ 
   *   format: 'adjective-color-noun-code',
   *   separator: '_',
   *   codeLength: 8,
   *   urlFriendly: true,
   *   includeTimestamp: true
   * }); // "Liels_Zils_Koks_lkj81a2b3c4d"
   */
  generate,

  /**
   * Validate if a string is a valid UUID in the expected format
   * @param {string} id - The ID to validate
   * @param {Object} [options] - Configuration options that were used to generate the ID
   * @returns {boolean} True if valid
   * 
   * @example
   * lvUuid.validate('Zaļš-Gurķis-a3b5c7'); // true
   * lvUuid.validate('Invalid-ID'); // false
   */
  validate,

  /**
   * Parse a UUID into its component parts
   * @param {string} id - The ID to parse
   * @param {Object} [options] - Configuration options that were used to generate the ID
   * @returns {Object|null} Parsed components or null if invalid
   * 
   * @example
   * lvUuid.parse('Zaļš-Gurķis-a3b5c7');
   * // {
   * //   full: 'Zaļš-Gurķis-a3b5c7',
   * //   adjective: 'Zaļš',
   * //   noun: 'Gurķis',
   * //   code: 'a3b5c7',
   * //   words: ['Zaļš', 'Gurķis']
   * // }
   */
  parse,

  /**
   * Get the default configuration
   * @returns {Object} Default configuration object
   */
  getDefaultConfig
};

