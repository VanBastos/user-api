import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.interface';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }

  create(name: string, email: string):
  User {
    const newUser: User = { id: this.nextId++, name, email };
    this.users.push(newUser);
    return newUser;
  }

  remove(id: number): void {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new NotFoundException('Usuário não encontrado');
    this.users.splice(index, 1);
  }

  update(id: number, name:string, email:string) {
    const user = this.users.find(u => u.id ===id);
    if (!user) {
    throw new
    NotFoundException('Usuário não encontrado');
    }
    user.name = name;
    user.email = email;
    return user;
}
}