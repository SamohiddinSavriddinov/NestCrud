import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Delete,
  Patch,
  ParseIntPipe,
} from "@nestjs/common";

import { UserService } from "./users.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(":userId")
  getOneUserId(@Param("userId", ParseIntPipe) id: number) {
    return this.userService.getOneUser(id);
  }

  @Get()
  getAllUsers() {
    return this.userService.getUsers();
  }

  @Post()
  createUser(@Body() data: CreateUserDto) {
    return this.userService.createUser(data);
  }

  @Patch(":userId")
  updateUser(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() data: { name?: string; age?: number },
  ) {
    return this.userService.updateUser(userId, data);
  }

  @Delete(":userId")
  deleteUser(@Param("userId", ParseIntPipe) userId: number) {
    return this.userService.deleteUser(userId);
  }
}
