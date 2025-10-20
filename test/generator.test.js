/**
 * Test suite for normaals-uuid
 */

const lvUuid = require('../index');

// Test counter
let testsRun = 0;
let testsPassed = 0;
let testsFailed = 0;

/**
 * Simple test assertion
 */
function assert(condition, message) {
  testsRun++;
  if (condition) {
    testsPassed++;
    console.log(`✓ ${message}`);
  } else {
    testsFailed++;
    console.error(`✗ ${message}`);
  }
}

/**
 * Test: Basic generation
 */
function testBasicGeneration() {
  console.log('\n=== Testing Basic Generation ===');
  
  const id = lvUuid.generate();
  assert(typeof id === 'string', 'Should return a string');
  assert(id.length > 0, 'Should not be empty');
  assert(id.includes('-'), 'Should contain separator');
  
  const parts = id.split('-');
  assert(parts.length === 3, 'Default format should have 3 parts (adjective-noun-code)');
  
  console.log(`Generated: ${id}`);
}

/**
 * Test: Different formats
 */
function testFormats() {
  console.log('\n=== Testing Different Formats ===');
  
  // Test adjective-noun-code
  const id1 = lvUuid.generate({ format: 'adjective-noun-code' });
  assert(id1.split('-').length === 3, 'adjective-noun-code should have 3 parts');
  console.log(`adjective-noun-code: ${id1}`);
  
  // Test color-noun-code
  const id2 = lvUuid.generate({ format: 'color-noun-code' });
  const parts2 = id2.split('-');
  // Note: Multi-word colors (e.g., "Gaiši-Zaļa") create more parts, so check for at least 3
  assert(parts2.length >= 3, 'color-noun-code should have at least 3 parts');
  console.log(`color-noun-code: ${id2}`);
  
  // Test adjective-color-noun-code
  const id3 = lvUuid.generate({ format: 'adjective-color-noun-code' });
  const parts3 = id3.split('-');
  // Note: Multi-word adjectives/colors (e.g., "Gaiši-Sarkana") create more parts, so check for at least 4
  assert(parts3.length >= 4, 'adjective-color-noun-code should have at least 4 parts');
  console.log(`adjective-color-noun-code: ${id3}`);
  
  // Test noun-code
  const id4 = lvUuid.generate({ format: 'noun-code' });
  assert(id4.split('-').length === 2, 'noun-code should have 2 parts');
  console.log(`noun-code: ${id4}`);
}

/**
 * Test: Custom separator
 */
function testCustomSeparator() {
  console.log('\n=== Testing Custom Separator ===');
  
  const id1 = lvUuid.generate({ separator: '_' });
  assert(id1.includes('_'), 'Should use underscore separator');
  assert(!id1.includes('-'), 'Should not contain default separator');
  console.log(`With underscore: ${id1}`);
  
  const id2 = lvUuid.generate({ separator: '.' });
  assert(id2.includes('.'), 'Should use dot separator');
  console.log(`With dot: ${id2}`);
}

/**
 * Test: Custom code length
 */
function testCustomCodeLength() {
  console.log('\n=== Testing Custom Code Length ===');
  
  const id1 = lvUuid.generate({ codeLength: 4 });
  const code1 = id1.split('-').pop();
  assert(code1.length === 4, 'Code should be 4 characters');
  console.log(`Length 4: ${id1}`);
  
  const id2 = lvUuid.generate({ codeLength: 8 });
  const code2 = id2.split('-').pop();
  assert(code2.length === 8, 'Code should be 8 characters');
  console.log(`Length 8: ${id2}`);
  
  const id3 = lvUuid.generate({ codeLength: 12 });
  const code3 = id3.split('-').pop();
  assert(code3.length === 12, 'Code should be 12 characters');
  console.log(`Length 12: ${id3}`);
}

/**
 * Test: Validation
 */
function testValidation() {
  console.log('\n=== Testing Validation ===');
  
  const validId = lvUuid.generate();
  assert(lvUuid.validate(validId), 'Should validate correctly generated ID');
  
  assert(!lvUuid.validate(''), 'Should reject empty string');
  assert(!lvUuid.validate('invalid'), 'Should reject invalid format');
  assert(!lvUuid.validate('Too-Many-Parts-Here-Invalid'), 'Should reject wrong number of parts');
  assert(!lvUuid.validate(null), 'Should reject null');
  assert(!lvUuid.validate(undefined), 'Should reject undefined');
  
  // Test with custom format
  const customId = lvUuid.generate({ format: 'adjective-color-noun-code' });
  assert(
    lvUuid.validate(customId, { format: 'adjective-color-noun-code' }),
    'Should validate custom format with correct options'
  );
}

/**
 * Test: Parsing
 */
function testParsing() {
  console.log('\n=== Testing Parsing ===');
  
  const id = lvUuid.generate({ format: 'adjective-noun-code' });
  const parsed = lvUuid.parse(id);
  
  assert(parsed !== null, 'Should parse valid ID');
  assert(parsed.full === id, 'Should include full ID');
  assert(parsed.adjective !== undefined, 'Should extract adjective');
  assert(parsed.noun !== undefined, 'Should extract noun');
  assert(parsed.code !== undefined, 'Should extract code');
  assert(Array.isArray(parsed.words), 'Should include words array');
  assert(parsed.words.length === 2, 'Should have 2 words for adjective-noun format');
  
  console.log(`Parsed:`, parsed);
  
  // Test parsing invalid ID
  const invalidParsed = lvUuid.parse('invalid-id');
  assert(invalidParsed === null, 'Should return null for invalid ID');
}

/**
 * Test: Uniqueness (collision test)
 */
function testUniqueness() {
  console.log('\n=== Testing Uniqueness ===');
  console.log('Generating 10,000 IDs to check for collisions...');
  
  const ids = new Set();
  const count = 10000;
  
  for (let i = 0; i < count; i++) {
    const id = lvUuid.generate();
    ids.add(id);
  }
  
  assert(ids.size === count, `Should generate ${count} unique IDs (found ${ids.size})`);
  
  console.log(`Generated ${ids.size} unique IDs out of ${count} attempts`);
}

/**
 * Test: Entropy calculation
 */
function testEntropy() {
  console.log('\n=== Testing Entropy ===');
  
  const codes = new Set();
  const count = 1000;
  
  for (let i = 0; i < count; i++) {
    const id = lvUuid.generate({ codeLength: 6 });
    const code = id.split('-').pop();
    codes.add(code);
  }
  
  // With 6 hex characters, we have 16^6 = 16,777,216 possible combinations
  // Generating 1000 should all be unique
  assert(
    codes.size === count,
    `Should generate ${count} unique codes (found ${codes.size})`
  );
  
  console.log(`Generated ${codes.size} unique codes out of ${count} attempts`);
  console.log(`Theoretical possibilities with 6 hex chars: ${Math.pow(16, 6).toLocaleString()}`);
}

/**
 * Test: Combined options
 */
function testCombinedOptions() {
  console.log('\n=== Testing Combined Options ===');
  
  const id = lvUuid.generate({
    format: 'adjective-color-noun-code',
    separator: '_',
    codeLength: 8
  });
  
  const parts = id.split('_');
  assert(parts.length >= 4, 'Should have at least 4 parts');
  assert(id.includes('_'), 'Should use underscore');
  assert(!id.includes('-'), 'Should not use dash');
  // The code is always the last part
  const code = parts[parts.length - 1];
  assert(code.length === 8, 'Code should be 8 characters');
  
  console.log(`Combined options: ${id}`);
}

/**
 * Test: Error handling
 */
function testErrorHandling() {
  console.log('\n=== Testing Error Handling ===');
  
  try {
    lvUuid.generate({ format: 'invalid-format' });
    assert(false, 'Should throw error for invalid format');
  } catch (e) {
    assert(true, 'Should throw error for invalid format');
  }
  
  try {
    lvUuid.generate({ codeLength: 2 });
    assert(false, 'Should throw error for code length < 4');
  } catch (e) {
    assert(true, 'Should throw error for code length < 4');
  }
  
  try {
    lvUuid.generate({ codeLength: 50 });
    assert(false, 'Should throw error for code length > 32');
  } catch (e) {
    assert(true, 'Should throw error for code length > 32');
  }
}

/**
 * Test: Capitalization
 */
function testCapitalization() {
  console.log('\n=== Testing Capitalization ===');
  
  const id = lvUuid.generate();
  const parts = id.split('-');
  
  // Check that word parts start with capital letter
  for (let i = 0; i < parts.length - 1; i++) {
    const firstChar = parts[i].charAt(0);
    assert(
      firstChar === firstChar.toUpperCase(),
      `Part "${parts[i]}" should start with capital letter`
    );
  }
  
  console.log(`Properly capitalized: ${id}`);
}

/**
 * Test: URL-friendly option
 */
function testUrlFriendly() {
  console.log('\n=== Testing URL-Friendly Option ===');
  
  // Generate multiple IDs with URL-friendly option
  let foundSpecialChar = false;
  const specialChars = ['ņ', 'ķ', 'ļ', 'ū', 'ā', 'ē', 'č', 'ģ', 'ī', 'š', 'ž', 'Ņ', 'Ķ', 'Ļ', 'Ū', 'Ā', 'Ē', 'Č', 'Ģ', 'Ī', 'Š', 'Ž'];
  
  // Test URL-friendly IDs (should have NO special characters)
  for (let i = 0; i < 50; i++) {
    const urlId = lvUuid.generate({ urlFriendly: true });
    const hasSpecialChar = specialChars.some(char => urlId.includes(char));
    if (hasSpecialChar) {
      foundSpecialChar = true;
      console.error(`Found special char in URL-friendly ID: ${urlId}`);
    }
  }
  assert(!foundSpecialChar, 'URL-friendly IDs should not contain special characters');
  
  // Generate a normal ID and a URL-friendly ID
  const normalId = lvUuid.generate();
  const urlId = lvUuid.generate({ urlFriendly: true });
  
  console.log(`Normal ID:       ${normalId}`);
  console.log(`URL-friendly ID: ${urlId}`);
  
  // Test validation works for both
  assert(lvUuid.validate(normalId), 'Should validate normal ID');
  assert(lvUuid.validate(urlId), 'Should validate URL-friendly ID');
}

/**
 * Test: Special character conversion
 */
function testSpecialCharConversion() {
  console.log('\n=== Testing Special Character Conversion ===');
  
  const { toUrlFriendly } = require('../lib/dictionaries');
  
  // Test all Latvian special characters
  assert(toUrlFriendly('zaļš') === 'zals', 'ļ should convert to l');
  assert(toUrlFriendly('Zaļš') === 'Zals', 'Ļ should convert to L');
  assert(toUrlFriendly('gurķis') === 'gurkis', 'ķ should convert to k');
  assert(toUrlFriendly('Ķiķis') === 'Kikis', 'Ķ should convert to K');
  assert(toUrlFriendly('ūdens') === 'udens', 'ū should convert to u');
  assert(toUrlFriendly('lācis') === 'lacis', 'ā should convert to a');
  assert(toUrlFriendly('ēdiens') === 'ediens', 'ē should convert to e');
  assert(toUrlFriendly('čiekurs') === 'ciekurs', 'č should convert to c');
  assert(toUrlFriendly('ģimene') === 'gimene', 'ģ should convert to g');
  assert(toUrlFriendly('zīle') === 'zile', 'ī should convert to i');
  assert(toUrlFriendly('šalts') === 'salts', 'š should convert to s');
  assert(toUrlFriendly('žurnāls') === 'zurnals', 'ž should convert to z');
  assert(toUrlFriendly('Ņemšana') === 'Nemsana', 'Ņ should convert to N');
  
  console.log('All special character conversions working correctly');
}

/**
 * Run all tests
 */
function runTests() {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║         NORMAALS-UUID TEST SUITE                      ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  
  testBasicGeneration();
  testFormats();
  testCustomSeparator();
  testCustomCodeLength();
  testValidation();
  testParsing();
  testUniqueness();
  testEntropy();
  testCombinedOptions();
  testErrorHandling();
  testCapitalization();
  testUrlFriendly();
  testSpecialCharConversion();
  
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║                  TEST RESULTS                          ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log(`Total tests: ${testsRun}`);
  console.log(`Passed: ${testsPassed} ✓`);
  console.log(`Failed: ${testsFailed} ✗`);
  console.log(`Success rate: ${((testsPassed / testsRun) * 100).toFixed(2)}%`);
  
  if (testsFailed === 0) {
    console.log('\n🎉 All tests passed!');
    process.exit(0);
  } else {
    console.log('\n❌ Some tests failed!');
    process.exit(1);
  }
}

// Run tests
runTests();

