const slugify = require('slugify'); // Install slugify

module.exports = (text) => slugify(text, { lower: true, strict: true });