import User from "../models/userModel.js";

export const listUsers = async (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  try {
    const users = await User.findAll();
    res.render("users", { title: "Users", users });
  } catch (error) {
    res.render("users", { title: "Users", error: "Failed to load users" });
  }
};

export const showCreateUser = (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  res.render("user-create", { title: "Create User" });
};

export const createUser = async (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  const { name, email, password } = req.body;
  try {
    await User.create({ name, email, password });
    res.redirect("/users");
  } catch (error) {
    res.render("user-create", {
      title: "Create User",
      error: "Failed to create user",
    });
  }
};

export const showEditUser = async (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.redirect("/users");
    }
    res.render("user-edit", { title: "Edit User", user });
  } catch (error) {
    res.redirect("/users");
  }
};

export const updateUser = async (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  const { name, email, password } = req.body;
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.redirect("/users");
    }
    await user.update({ name, email, password });
    res.redirect("/users");
  } catch (error) {
    res.render("user-edit", {
      title: "Edit User",
      user: { id: req.params.id, name, email },
      error: "Failed to update user",
    });
  }
};

export const deleteUser = async (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.redirect("/users");
    }
    await user.destroy();
    res.redirect("/users");
  } catch (error) {
    res.redirect("/users");
  }
};
