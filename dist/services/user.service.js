"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_repository_1 = require("../repositories/user.repository");
class UserService {
    constructor() {
        this.userRepo = new user_repository_1.UserRepository();
    }
    async registerUser(data, avatar) {
        const existingUser = await this.userRepo.findByEmail(data.email);
        if (existingUser)
            throw new Error("Email already exists");
        const hashedPassword = await bcrypt_1.default.hash(data.password, 10);
        const user = this.userRepo.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            avatar,
        });
        return await this.userRepo.save(user);
    }
    async login(email, password) {
        const user = await this.userRepo.findByEmail(email);
        if (!user)
            return null;
        const isMatch = await bcrypt_1.default.compare(password, user.password);
        if (!isMatch)
            return null;
        return jsonwebtoken_1.default.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });
    }
    async getProfile(id) {
        return await this.userRepo.findById(id);
    }
}
exports.UserService = UserService;
