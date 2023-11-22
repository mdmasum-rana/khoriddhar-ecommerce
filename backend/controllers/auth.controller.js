import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { createError } from "../utils/create.error.js";
import jwt from "jsonwebtoken";

export const authSignUp = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const createUser = new User({
      name,
      username,
      email,
      password: hashedPassword,
    });

    await createUser
      .save()
      .then((user) => {
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res
          .cookie("access_token", token, {
            httpOnly: true,
            expires: new Date(Date.now() + 48 * 60 * 60 * 1000),
          })
          .status(201)
          .json({
            success: true,
            message: "User created successfully",
            user,
          });
      })
      .catch((err) => {
        if (err.keyPattern.username)
          next(createError(400, "Username already exists"));
        else if (err.keyPattern.email)
          next(createError(400, "Email already exists"));
        else next(err);
      });
  } catch (error) {
    next(error);
  }
};
export const authLogin = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;

    const user = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (!user) return next(createError(404, "User not found"));

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return next(createError(400, "Wrong password"));

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res
      .cookie("access_token", token, {
        httpOnly: true,
        expires: new Date(Date.now() + 48 * 60 * 60 * 1000),
      })
      .status(200)
      .json({
        success: true,
        message: "User signed in successfully",
        user,
      });
  } catch (error) {
    next(error);
  }
};
