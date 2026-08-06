const { v4: uuidv4 } = require('uuid');

// Generates a short, unique, human-readable transaction reference
// e.g. RIZQ-8F3C1A20
const generateTxnRef = (prefix = 'RIZQ') => {
  const id = uuidv4().split('-')[0].toUpperCase();
  return `${prefix}-${id}`;
};

module.exports = { generateTxnRef };
