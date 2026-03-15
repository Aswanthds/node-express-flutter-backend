const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/', authController.showRoot);
router.get('/login', authController.showLogin);
router.get('/signup', authController.showSignUp);
router.post('/login', authController.handleLogin);
router.post('/signup', authController.handleSignUp);
router.get('/logout', authController.handleLogout);

module.exports = router;
