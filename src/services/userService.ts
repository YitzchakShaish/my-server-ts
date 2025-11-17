import fs from 'fs';
import path from 'path';

interface User {
  id: number;
  name: string;
  email: string;
}

export class UserService {
private dataPath = path.join(__dirname, '../DB/data.json');

  private readData(): { users: User[] } {
    const raw = fs.readFileSync(this.dataPath, 'utf-8');
    return JSON.parse(raw);
  }

  getAllUsers(): User[] {
    const data = this.readData();
    return data.users;
  }

  getUserById(id: number): User | undefined {
    const data = this.readData();
    return data.users.find(u => u.id === id);
  }
}
