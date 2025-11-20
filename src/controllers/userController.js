// src/controllers/userController.js
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';

const UserController = {
  signup: async (req, res, next) => {
    const { name, email } = req.body;
    if (!email) return next(new ApiError(400, 'Email required'));

    const exists = await User.findOne({ email });
    if (exists) return next(new ApiError(409, 'User already exists'));

    const user = new User({ name, email });
    await user.save();
    res.status(201).json({ id: user._id, email: user.email });
  },

  login: async (req, res, next) => {
    // example placeholder
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return next(new ApiError(401, 'Invalid credentials'));
    // normally check password + issue JWT
    res.json({ message: 'Logged in (not implemented)', userId: user._id });
  },

  list: async (req, res, next) => {
    const users = await User.find().limit(50).lean();
    res.json(users);
  }
};

export default UserController;
