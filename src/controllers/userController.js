const userService = require('../services/userService');
const { success } = require('../utils/response');

const getUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(success(users));
};

const createUser = async (req, res) => {
  const user = await userService.createUser(req.body);
  res.status(201).json(success(user));
};

module.exports = {
  getUsers,
  createUser,
};
