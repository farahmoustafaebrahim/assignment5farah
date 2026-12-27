import { User } from "../../DB/models/index.js";

// POST /users/signup
export const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(409).json({ message: "Email already exists." });
    }

    const user = User.build({ name, email, password, role });
    await user.save();

    res.status(201).json({ message: "User added successfully." });
  } catch (error) {
    // validation errors from sequelize
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: "Validation error",
        errors: error.errors.map((e) => e.message),
      });
    }
    res.status(400).json({ message: error.message });
  }
};

// PUT /users/:id
export const createOrUpdate = async (req, res) => {
  const { id } = req.params;

  await User.upsert({ id, ...req.body }, { validate: false });

  res.json({ message: "User created or updated successfully" });
};

// GET /users/by-email?email=
export const findByEmail = async (req, res) => {
  const { email } = req.query;

  const user = await User.findOne({ where: { email } });
  if (!user) {
    return res.status(404).json({ message: "no user found" });
  }

  res.json({ user });
};

// GET /user/:id
export const getUserById = async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["role", "password"] },
  });

  if (!user) {
    return res.status(404).json({ message: "no user found" });
  }

  res.json(user);
};
