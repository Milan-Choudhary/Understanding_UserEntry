const express = require('express');

const router = express.Router();

const verify = require('../middleware/verifyFirebase');

const controller = require('../controllers/userController');

router.post('/', verify, controller.saveUser);
router.post('/save', verify, controller.saveUser);
router.get('/me', verify, controller.getCurrentUser);

module.exports = router;
