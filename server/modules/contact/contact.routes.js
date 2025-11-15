const express = require('express');
const { sendController } = require('./contact.controller');

const router = express.Router();

router.post('/:slug', sendController); // Public, to send message to /portfolio/:slug/contact

module.exports = router;