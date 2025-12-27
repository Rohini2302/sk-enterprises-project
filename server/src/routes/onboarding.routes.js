const express = require('express');
const { saveDraft, getDraft, submitOnboarding } = require('../controllers/onboarding.controller');

const router = express.Router();

// Save draft
router.post('/draft', saveDraft);

// Get draft
router.get('/draft/:userId', getDraft);

// Submit onboarding
router.post('/submit', submitOnboarding);

module.exports = router;