import { DataSource } from "typeorm";
import {User} from "./entities/User";

export const AppDataSource = new DataSource({
    type: 'mongodb',
    url: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/typescript',
    synchronize: true,
    logging: false,
    entities: [User],
});

