const express = require('express');

const router = new express.Router();

const { register, login } = require('../controllers/authController');

const auth = require('../middleware/auth');

router.post('/register', register);

router.post('/login', login);

router.get('/profile', auth, async (req, res) => {
  res.send(req.user);
});

module.exports = router;
