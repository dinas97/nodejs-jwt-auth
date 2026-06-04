const mongoose = require('mongoose');
const validator = require('validator');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    validate(value) {
      if (!validator.isAlpha(value.replace(/\s/g, ''))) {
        throw new Error('Name must contain letters only');
      }
    },
  },

  password: {
    type: String,
    required: [true, 'Password is required'],
    trim: true,
    minlength: [8, 'Password must be at least 8 characters long'],
    validate(value) {
      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).+$/;

      if (!passwordRegex.test(value)) {
        throw new Error(
          'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        );
      }
    },
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    unique: true,
    validate: {
      validator(value) {
        return validator.isEmail(value);
      },
      message: 'Please provide a valid email address',
    },
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    validate: {
      validator(value) {
        return value > 0;
      },
      message: 'Age must be greater than 0',
    },
  },

  city: {
    type: String,
    trim: true,
    maxlength: [50, 'City name cannot exceed 50 characters'],
  },
  tokens: [
    {
      type: String,
      required: true,
    },
  ],
});

userSchema.pre('save', async function () {
  const user = this;

  if (user.isModified('password')) {
    user.password = await bcryptjs.hash(user.password, 10);
  }
});

//login

userSchema.statics.findByCredentials = async function (email, password) {
  const user = await this.findOne({ email });

  if (!user) {
    throw new Error('Unable to login');
  }

  const isMatch = await bcryptjs.compare(password, user.password);

  if (!isMatch) {
    throw new Error('Unable to login');
  }

  return user;
};

userSchema.methods.generateToken = async function () {
  const user = this;

  const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET);

  user.tokens = user.tokens.concat(token);

  await user.save();

  return token;
};

userSchema.methods.toJSON = function () {
  const user = this;

  const userObject = user.toObject();

  delete userObject.password;
  delete userObject.tokens;

  return userObject;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
