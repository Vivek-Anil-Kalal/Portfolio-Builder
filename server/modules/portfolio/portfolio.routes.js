const express = require('express');
const { createController, updateController, getController, upload } = require('./portfolio.controller');

const router = express.Router();

router.post('/', upload, createController);
router.put('/', upload, updateController);
router.get('/:slug', getController); // Public access for viewing

module.exports = router;