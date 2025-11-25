import { AppDataSource } from "../config/datasource";
import { Group } from "../entities/Group";
import { User } from "../entities/User";

export class GroupService {
    private groupRepo = AppDataSource.getRepository(Group);
    private userRepo = AppDataSource.getRepository(User);

    async createGroup(name: string) {
        const group = new Group();
        group.name = name;
        const saved = await this.groupRepo.save(group);
        return { success: true, group: saved };
    }

    async getAllGroupsWithCounts() {
        const groups = await this.groupRepo.find({ relations: ["users"] });
        const result = groups.map(g => ({
            id: g.id,
            name: g.name,
            userCount: g.users.length,
            users: g.users.map(u => ({ id: u.id, name: u.name, email: u.email }))
        }));
        return { success: true, groups: result };
    }
    async addUserToGroup(userId: number, groupId: number) {
        const user = await this.userRepo.findOne({ where: { id: userId }, relations: ["groups"] });
        const group = await this.groupRepo.findOne({ where: { id: groupId }, relations: ["users"] });

        if (!user || !group) return { success: false, message: "User or Group not found" };

        if (!user.groups.some(g => g.id === group.id)) {
            user.groups.push(group);
            await this.userRepo.save(user);
        }

        return { success: true, user };
    }
}
