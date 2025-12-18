const userRepository = require('../repositories/userRepository');
const User = require('../models/user');

const getAllUsers = async () => {
  return userRepository.findAll();
};

const createUser = async (data) => {
  if (!data.name || !data.email) {
    throw new Error('Name and email are required');
  }

  const user = new User(data);
  return userRepository.save(user);
};

module.exports = {
  getAllUsers,
  createUser,
};
