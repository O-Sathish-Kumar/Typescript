import { AppDataSource } from "../dbconnection";
import { User } from "../entities/User";
import { ObjectId } from "mongodb";

export class UserRepository {
  private repo = AppDataSource.getMongoRepository(User);

  create(data: Partial<User>) {
    return this.repo.create(data);
  }

  save(user: User) {
    return this.repo.save(user);
  }

  findByEmail(email: string) {
    return this.repo.findOneBy({ email });
  }

  findById(id: string) {
    return this.repo.findOneBy({ _id:  new ObjectId(id) });
  }
}