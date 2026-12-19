import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class TeacherService {
  private teachers = [
    { id: 1, name: "MuhammadRizo", age: 19 },
    { id: 2, name: "Ilhom", age: 19 },
    { id: 3, name: "Samohiddin", age: 18 },
  ];

  getOneTeacher(id: number) {
    const teacher = this.teachers.find((teacher) => teacher.id === id);

    if (!teacher) {
      throw new NotFoundException("Teacher not found");
    }

    return {
      success: true,
      data: teacher,
    };
  }

  getTeachers() {
    return this.teachers;
  }

  createTeacher(data: { name: string; age: number }) {
    const newTeacher = {
      id: this.teachers.length
        ? this.teachers[this.teachers.length - 1].id + 1
        : 1,
      ...data,
    };

    this.teachers.push(newTeacher);

    return {
      success: true,
      message: "Teacher added",
    };
  }

  updateTeacher(teacherId: number, data: { name?: string; age?: number }) {
    let teacher = this.teachers.find((teacher) => teacher.id === teacherId);

    if (!teacher) {
      throw new NotFoundException("Teacher not found!");
    }

    Object.assign(teacher, data);

    return {
      success: true,
      message: "teacher updated",
      data: teacher,
    };
  }

  deleteTeacher(teacherId: number) {
    const teacher = this.teachers.find((teacher) => teacher.id === teacherId);

    if (!teacher) {
      throw new NotFoundException(" Teacher not found");
    }

    this.teachers = this.teachers.filter((teacher) => teacher.id !== teacherId);

    return {
      success: true,
      message: "Teacher deleted",
    };
  }
}
