"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const User_1 = require("./entities/User");
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'mongodb',
    url: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/typescript',
    synchronize: true,
    logging: false,
    entities: [User_1.User],
});
