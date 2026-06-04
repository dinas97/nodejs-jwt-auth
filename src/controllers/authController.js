const User = require('../models/user');

// REGISTER
const register = async (req, res) => {
  try {
    const user = new User(req.body);

    await user.save();

    const token = await user.generateToken();

    res.status(201).send({ user, token });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const user = await User.findByCredentials(
      req.body.email,
      req.body.password,
    );

    const token = await user.generateToken();

    res.send({ user, token });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

module.exports = {
  register,
  login,
};
