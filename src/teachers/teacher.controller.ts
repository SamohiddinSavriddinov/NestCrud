import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Body,
  Delete,
  Patch,
} from "@nestjs/common";

import { createTeacherDto } from "./dto/create-teacher.dto.js";
import { TeacherService } from "./teacher.service.js";

@Controller("teachers")
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Get(":teacherId")
  getOneTeacherId(@Param("teacherId", ParseIntPipe) id: number) {
    return this.teacherService.getOneTeacher(id);
  }

  @Get()
  getAllTeachers() {
    return this.teacherService.getTeachers();
  }

  @Post()
  createTeacher(@Body() data: createTeacherDto) {
    return this.teacherService.createTeacher(data);
  }

  @Delete(":teacherId")
  deleteTeacher(@Param("teacherId", ParseIntPipe) teacherId: number) {
    return this.teacherService.deleteTeacher(teacherId);
  }

  @Patch(":teacherId")
  updateTeacher(
    @Param("teacherId", ParseIntPipe) teacherId: number,
    @Body() data: { name?: string; age?: number },
  ) {
    return this.teacherService.updateTeacher(teacherId, data);
  }
}
