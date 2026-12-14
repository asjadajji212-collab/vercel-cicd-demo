// Chhoti si logic jis ke automated tests CI pipeline mein chalte hain.
function add(a, b) {
  return a + b;
}

function greet(name) {
  if (!name) return "Hello, World!";
  return `Hello, ${name}!`;
}

module.exports = { add, greet };
