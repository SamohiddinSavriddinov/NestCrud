import { Body, Controller, Get, Param, Post, Delete } from "@nestjs/common";
import { UserService } from "./users.service.js";

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('users/:userId')
  getOneUserId(@Param('userId') id : number) {
return this.userService.getOneUser(id)
  }




  @Get("users")
  getAllUsers() {
    return this.userService.getUsers();
  }

  @Post("users")
  createUser(@Body() data: { name: string; age: number }) {
    return this.userService.createUser(data)
  }

  @Delete('users/:userId')
  deleteUser(@Param('userId') userId : number){
    return this.userService.deleteUser(userId)
  }
}
