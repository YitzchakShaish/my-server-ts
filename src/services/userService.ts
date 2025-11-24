import { AppDataSource } from "../config/datasource";
import { User } from "../entities/User";
import { validate } from "class-validator";

export class UserService {
  private repo = AppDataSource.getRepository(User);

  async createUser(name: string, email: string) {
    const user = new User();
    user.name = name;
    user.email = email;
    const existing = await this.repo.findOne({ where: { email } });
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

    const saved = await this.repo.save(user);
    return { success: true, user: saved };
  }

  async getAllUsers() {
    try {
      const users = await this.repo.find();
      return { success: true, data: users };
    } catch (err) {
      return { success: false, error: "Unable to fetch users", details: err };
    }
  }

   async getUserById(id: number) {
    try {
      const user = await this.repo.findOne({ where: { id } });
      if (!user) {
        return { success: false, message: "User not found" };
      }
      return { success: true, data: user };
    } catch (err) {
      return { success: false, message: "Database or server error" };
    }
  }

}
