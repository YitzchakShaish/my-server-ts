import { AppDataSource } from "../config/datasource";
import { Group } from "../entities/Group";
import { User } from "../entities/User";
import { validate } from "class-validator";

export class UserService {
  private userRepo = AppDataSource.getRepository(User);
  private groupRepo = AppDataSource.getRepository(Group);

  async createUser(name: string, email: string) {
    const user = new User();
    user.name = name;
    user.email = email;
    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) {
      return {
        success: false,
        errors: [{ field: "email", messages: ["Email already in use"] }]
      };
    }
    const errors = await validate(user);
    if (errors.length > 0) {
      return {
        success: false,
        errors: errors.map(err => ({
          field: err.property,
          messages: Object.values(err.constraints || {})
        }))
      };
    }

    const saved = await this.userRepo.save(user);
    return { success: true, user: saved };
  }

  async getAllUsers() {
    try {
      const users = await this.userRepo.find();
      return { success: true, data: users };
    } catch (err) {
      return { success: false, error: "Unable to fetch users", details: err };
    }
  }

  async getUserById(id: number) {
    try {
      const user = await this.userRepo.findOne({ where: { id } });
      if (!user) {
        return { success: false, message: "User not found" };
      }
      return { success: true, data: user };
    } catch (err) {
      return { success: false, message: "Database or server error" };
    }
  }

  async getUserGroups(userId: number) {
    const user = await this.userRepo.findOne({ where: { id: userId }, relations: ["groups"] });
    if (!user) return { success: false, message: "User not found" };
    return { success: true, groups: user.groups };
  }
}
