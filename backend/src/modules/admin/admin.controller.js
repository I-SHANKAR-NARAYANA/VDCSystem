const User = require('../auth/user.model');
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, '-password');
    res.json(users);
  } catch (err) { next(err); }
};
module.exports = { getAllUsers };
