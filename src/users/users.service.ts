import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class UserService {
  private users = [
    { id: 1, name: "Ali", age: 18 },
    { id: 2, name: "Alisher", age: 1 },
    { id: 3, name: "Alijon", age: 10 },
  ];

  getOneUser(id: number) {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return {
      success: true,
      data: user,
    };
  }

  getUsers() {
    return this.users;
  }

  createUser(data: { name: string; age: number }) {
    const newUser = {
      id: this.users.length ? this.users[this.users.length - 1].id + 1 : 1,
      ...data,
    };

    this.users.push(newUser);

    return {
      success: true,
      message: "User added",
    };
  }

  updateUser(id: number, data: { name?: string; age?: number }) {
    let user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    Object.assign(user, data);

    return {
      success: true,
      message: "User updated",
      data: user,
    };
  }

  deleteUser(userId: number) {
    const user = this.users.find((user) => user.id === userId);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    this.users = this.users.filter((user) => user.id !== userId);

    return {
      success: true,
      message: "User deleted",
    };
  }
}
