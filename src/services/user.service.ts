import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { CreateUserDto } from "../dto/CreateUserDto";
import { UserRepository } from "../repositories/user.repository";


export class UserService {
    
  private userRepo = new UserRepository();

  async registerUser(data: CreateUserDto, avatar: string | undefined) {
    const existingUser = await this.userRepo.findByEmail(data.email);
    if (existingUser) throw new Error("Email already exists");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = this.userRepo.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      avatar,
    });

    return await this.userRepo.save(user);
  }

  async login(email: string, password: string): Promise<string | null> {
    const user = await this.userRepo.findByEmail(email);
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    return jwt.sign({ id: user.id }, process.env.JWT_SECRET!, {
      expiresIn: "1d",
    });
  }

  async getProfile(id: string) {
    return await this.userRepo.findById(id);
  }
}