import { db } from "../server";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import validator from "validator";
dotenv.config();

const loginUser = async (req: any, res: any) => {
  const { email, password } = req.body;
  try {
    const user = await db.user.findUnique({ where: { email } });
    if (!user) {
      return res.json({ success: false, message: "user Dosen't exists" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "invalid credentials" });
    }
    const token = createToken(user.id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "error" });
  }
};

const createToken = (id: any) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables.");
  }

  return jwt.sign({ id }, secret);
};




async function register(req: any, res: any) {
  try {
    const { name, email, password } = req.body;

    if (!validator.isEmail(email)) {
      return res.status(422).json({ success: false, message: "Please enter a valid email" });
    }

    if (password.length < 8) {
      return res.status(422).json({
        success: false,
        message: "Please enter a strong password (at least 8 characters).",
      });
    }

    const existingUser = await db.user.findUnique({
      where: { email: email },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await db.user.create({
      data: {
        name: name,
        email: email,
        password: hashedPassword,
      },
    });

    if (newUser) {
      const token = createToken(newUser.id); 
      return res.status(201).json({
        success: true,
        message: "User created successfully.",
        token,
        data: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
        },
      });
    } else {
      return res.status(500).json({
        success: false,
        message: "An error occurred while creating the user.",
      });
    }
  } catch (error) {
    console.error("Error during registration:", error);
    return res.status(500).json({
      success: false,
      message: `An unexpected error occurred: ${error}`,
    });
  }
}

const deleteUser = async (req: any, res: any) => {
  const { userId } = req.params;
  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "User ID is required",
    });
  }

  try {
    await db.user.delete({
      where: {
        id: userId,
      },
    });

    return res.json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred.",
    });
  }
};
export { register, loginUser, deleteUser };
