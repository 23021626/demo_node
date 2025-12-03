// demo_node - index.js
// Placeholder function demonstrating module exports

/**
 * Placeholder function — replace with real implementation.
 * @param {string} name
 * @returns {string}
 */
function greet(name) {
  return `Hello, ${name || 'world'}!`;
}

// Export the function for use by other modules or tests
module.exports = { greet };

// If run directly, show a simple demo
if (require.main === module) {
  console.log(greet(process.argv[2]));
}
