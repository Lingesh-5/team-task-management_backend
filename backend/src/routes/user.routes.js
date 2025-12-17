const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const User = require('../models/User');
const bcrypt = require('bcrypt');

/**
 * Admin creates a user
 * POST /api/users
 */
router.post('/', auth, role('ADMIN'), async (req, res, next) => {
  try {
    const { name, email, password, role: userRole } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: userRole || 'USER'
    });

    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

/**
 * Logged-in user gets own profile
 * GET /api/users/me
 */
router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
