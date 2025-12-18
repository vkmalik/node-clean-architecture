let users = [];
let id = 1;

const findAll = async () => {
  return users;
};

const save = async (user) => {
  user.id = id++;
  users.push(user);
  return user;
};

module.exports = {
  findAll,
  save,
};
