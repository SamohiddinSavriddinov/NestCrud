import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Delete,
  Patch,
} from "@nestjs/common";

import { createStudentDto } from "./dto/create-student.dto.js";
import { StudentService } from "./student.service.js";

@Controller("students")
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  createStudent(@Body() data: createStudentDto) {
    return this.studentService.createStudent(data);
  }

  @Get()
  getAllStudents() {
    return this.studentService.getStudents();
  }

  @Get(":studentId")
  getOneStudentId(@Param("studentId", ParseIntPipe) studentId: number) {
    return this.studentService.getOneStudent(studentId);
  }

  @Patch(":studentId")
  updateStudent(
    @Param("studentId", ParseIntPipe) studentId: number,
    @Body() data: { name?: string; age?: number },
  ) {
    return this.studentService.updateStudent(studentId, data);
  }

  @Delete(":studentId")
  deleteStudent(@Param("studentId", ParseIntPipe) studentId: number) {
    return this.studentService.deleteStudent(studentId);
  }
}
