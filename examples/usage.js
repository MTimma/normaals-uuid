/**
 * Usage examples for normaals-uuid
 */

const lvUuid = require('../index');

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║         NORMAALS-UUID USAGE EXAMPLES                  ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// Example 1: Basic usage
console.log('1. Basic Usage (default format: adjective-noun-code)');
console.log('────────────────────────────────────────────────────');
for (let i = 0; i < 5; i++) {
  console.log(`   ${lvUuid.generate()}`);
}

// Example 2: Different formats
console.log('\n2. Different Formats');
console.log('────────────────────────────────────────────────────');
console.log('   a) adjective-noun-code:');
for (let i = 0; i < 3; i++) {
  console.log(`      ${lvUuid.generate({ format: 'adjective-noun-code' })}`);
}

console.log('\n   b) color-noun-code:');
for (let i = 0; i < 3; i++) {
  console.log(`      ${lvUuid.generate({ format: 'color-noun-code' })}`);
}

console.log('\n   c) adjective-color-noun-code:');
for (let i = 0; i < 3; i++) {
  console.log(`      ${lvUuid.generate({ format: 'adjective-color-noun-code' })}`);
}

console.log('\n   d) noun-code (minimal):');
for (let i = 0; i < 3; i++) {
  console.log(`      ${lvUuid.generate({ format: 'noun-code' })}`);
}

// Example 3: Custom separator
console.log('\n3. Custom Separators');
console.log('────────────────────────────────────────────────────');
console.log(`   Underscore: ${lvUuid.generate({ separator: '_' })}`);
console.log(`   Dot:        ${lvUuid.generate({ separator: '.' })}`);
console.log(`   Space:      ${lvUuid.generate({ separator: ' ' })}`);
console.log(`   Colon:      ${lvUuid.generate({ separator: ':' })}`);

// Example 4: Custom code length
console.log('\n4. Custom Code Length');
console.log('────────────────────────────────────────────────────');
console.log(`   4 chars:  ${lvUuid.generate({ codeLength: 4 })}`);
console.log(`   6 chars:  ${lvUuid.generate({ codeLength: 6 })}`);
console.log(`   8 chars:  ${lvUuid.generate({ codeLength: 8 })}`);
console.log(`   12 chars: ${lvUuid.generate({ codeLength: 12 })}`);

// Example 5: Combined options
console.log('\n5. Combined Options');
console.log('────────────────────────────────────────────────────');
const customId = lvUuid.generate({
  format: 'adjective-color-noun-code',
  separator: '_',
  codeLength: 10
});
console.log(`   ${customId}`);

// Example 6: Validation
console.log('\n6. Validation');
console.log('────────────────────────────────────────────────────');
const validId = lvUuid.generate();
console.log(`   Valid ID:   ${validId}`);
console.log(`   Is valid:   ${lvUuid.validate(validId)}`);
console.log(`   Invalid ID: "Not-A-Valid-ID"`);
console.log(`   Is valid:   ${lvUuid.validate('Not-A-Valid-ID')}`);

// Example 7: Parsing
console.log('\n7. Parsing IDs');
console.log('────────────────────────────────────────────────────');
const id1 = lvUuid.generate({ format: 'adjective-noun-code' });
const parsed1 = lvUuid.parse(id1);
console.log(`   ID: ${id1}`);
console.log(`   Parsed:`, parsed1);

console.log('\n   ───');
const id2 = lvUuid.generate({ format: 'adjective-color-noun-code' });
const parsed2 = lvUuid.parse(id2, { format: 'adjective-color-noun-code' });
console.log(`   ID: ${id2}`);
console.log(`   Parsed:`, parsed2);

// Example 8: Real-world use cases
console.log('\n8. Real-World Use Cases');
console.log('────────────────────────────────────────────────────');

console.log('\n   a) User session IDs:');
const sessionId = lvUuid.generate({ format: 'adjective-noun-code', codeLength: 8 });
console.log(`      ${sessionId}`);

console.log('\n   b) File upload IDs:');
const fileId = lvUuid.generate({ format: 'color-noun-code', separator: '_' });
console.log(`      ${fileId}`);

console.log('\n   c) Transaction IDs:');
const transactionId = lvUuid.generate({
  format: 'adjective-color-noun-code',
  separator: '-',
  codeLength: 12
});
console.log(`      ${transactionId}`);

console.log('\n   d) Order numbers:');
const orderId = lvUuid.generate({ format: 'noun-code', codeLength: 10 });
console.log(`      ${orderId}`);

// Example 9: Get default config
console.log('\n9. Default Configuration');
console.log('────────────────────────────────────────────────────');
console.log('   ', lvUuid.getDefaultConfig());

// Example 10: Generate multiple IDs
console.log('\n10. Generate Multiple IDs (for batch operations)');
console.log('────────────────────────────────────────────────────');
const batchIds = Array.from({ length: 10 }, () => lvUuid.generate());
batchIds.forEach((id, idx) => {
  console.log(`   ${idx + 1}. ${id}`);
});

// Example 11: URL-Friendly Option
console.log('\n11. URL-Friendly Option (No Special Characters)');
console.log('────────────────────────────────────────────────────');
console.log('   Normal (with Latvian letters):');
for (let i = 0; i < 3; i++) {
  console.log(`      ${lvUuid.generate()}`);
}
console.log('\n   URL-Friendly (ASCII only):');
for (let i = 0; i < 3; i++) {
  console.log(`      ${lvUuid.generate({ urlFriendly: true })}`);
}
console.log('\n   Comparison:');
const normal = lvUuid.generate();
const urlFriendly = lvUuid.generate({ urlFriendly: true });
console.log(`      With special letters: ${normal}`);
console.log(`      URL-friendly:        ${urlFriendly}`);
console.log('\n   Use URL-friendly for:');
console.log('      - URLs: /lobby/Zals-Kakis-a3b5c7');
console.log('      - File names: report-Sarkana-Maja-1b2c3d.pdf');
console.log('      - Database keys (ASCII-only systems)');
console.log('      - API endpoints');

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║         End of Examples - Happy Coding! 🚀           ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

