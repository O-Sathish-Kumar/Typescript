import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export const register = async (req: Request, res: Response) => {
  try {
    const avatar = req.file?.filename;

    const user = await userService.registerUser(req.body, avatar);

    res.status(201).json({
      message: "User registered",
      user: {
        ...user,
        avatarUrl: avatar
          ? `${req.protocol}://${req.get("host")}/uploads/${avatar}`
          : null,
      },
    });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {

    console.log(req.body);
  const { email, password } = req.body;

  const token = await userService.login(email, password);

  if (!token) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  res.json({ token });
};

export const profile = async (req: Request, res: Response) => {
  const id = req.user!.id;
    console.log(id);
  const user = await userService.getProfile(id);

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  const avatarUrl = user.avatar
    ? `${req.protocol}://${req.get("host")}/uploads/${user.avatar}`
    : null;

  res.json({
    user: {
      ...user,
      avatar: avatarUrl,
    },
  });
};
