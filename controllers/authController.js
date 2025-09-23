import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const showLogin = (req, res) => {
  res.render("login", { title: "Login" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.render("login", {
        title: "Login",
        error: "Invalid email or password",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render("login", {
        title: "Login",
        error: "Invalid email or password",
      });
    }
    req.session.userId = user.id;
    req.flash("success_msg", "Login success!");

    res.redirect("/users");
  } catch (error) {
    res.render("login", { title: "Login", error: "Something went wrong" });
  }
};

export const showRegister = (req, res) => {
  res.render("register", { title: "Register" });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.render("register", {
        title: "Register",
        error: "Email already exists",
      });
    }
    const user = await User.create({ name, email, password });
    req.session.userId = user.id;
    res.redirect("/users");
  } catch (error) {
    res.render("register", {
      title: "Register",
      error: "Something went wrong",
    });
  }
};

export const logout = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};
