"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.profile = exports.login = exports.register = void 0;
const user_service_1 = require("../services/user.service");
const userService = new user_service_1.UserService();
const register = async (req, res) => {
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
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
exports.register = register;
const login = async (req, res) => {
    console.log(req.body);
    const { email, password } = req.body;
    const token = await userService.login(email, password);
    if (!token) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
    }
    res.json({ token });
};
exports.login = login;
const profile = async (req, res) => {
    const id = req.user.id;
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
exports.profile = profile;
