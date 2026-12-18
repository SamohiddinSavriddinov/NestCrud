import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService {
  private users = [
    { id: 1, name: "Ali", age: 18 },
    { id: 2, name: "Alisher", age: 1 },
    { id: 3, name: "Alijon", age: 10 },
  ];

  getOneUser(id : number){
    let user = this.users.find(user => user.id === Number(id))

    return {
        success: true,
        data: user
    }
  }

  getUsers() {
    return this.users;
  }

  createUser(data: { name: string; age: number }) {
    let newUser = {
      id: this.users.length ? this.users[this.users.length - 1].id + 1 : 1,
      ...data,
    };
    this.users.push(newUser);
    return {
      success: true,
      message: "User added",
    };
  }

  deleteUser(userId : number) {
    this.users = this.users.filter(user => user.id != userId)

    return {
        success : true,
        message: 'User deleted'
    }
  }
}
