"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const dbconnection_1 = require("../dbconnection");
const User_1 = require("../entities/User");
const mongodb_1 = require("mongodb");
class UserRepository {
    constructor() {
        this.repo = dbconnection_1.AppDataSource.getMongoRepository(User_1.User);
    }
    create(data) {
        return this.repo.create(data);
    }
    save(user) {
        return this.repo.save(user);
    }
    findByEmail(email) {
        return this.repo.findOneBy({ email });
    }
    findById(id) {
        return this.repo.findOneBy({ _id: new mongodb_1.ObjectId(id) });
    }
}
exports.UserRepository = UserRepository;
