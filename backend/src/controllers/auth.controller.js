const bcrypt = require('bcrypt');
const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const { signAccess, signRefresh } = require('../utils/jwt');

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password)))
    return res.status(401).json({ message: 'Invalid credentials' });

  const accessToken = signAccess(user);
  const refreshToken = signRefresh(user);

  await RefreshToken.create({
    user: user._id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 7*24*60*60*1000)
  });

  res.json({ accessToken, refreshToken, user });
};

exports.logout = async (req, res) => {
  await RefreshToken.deleteOne({ token: req.body.refreshToken });
  res.json({ message: 'Logged out' });
};
