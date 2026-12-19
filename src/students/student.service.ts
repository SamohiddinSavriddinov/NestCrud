import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class StudentService {
  private students = [
    { id: 1, name: "Ramazon", age: 10 },
    { id: 2, name: "Eldor", age: 19 },
    { id: 1, name: "Rajabboy", age: 34 },
  ];

  createStudent(data: { name: string; age: number }) {
    const newStudent = {
      id: this.students.length
        ? this.students[this.students.length - 1].id + 1
        : 1,
      ...data,
    };

    this.students.push(newStudent);

    return {
      success: true,
      message: "Student added",
    };
  }

  getStudents() {
    return this.students;
  }

  getOneStudent(studentId: number) {
    const student = this.students.find((student) => student.id === studentId);

    if (!student) {
      throw new NotFoundException("Student not found");
    }

    return {
      success: true,
      data: student,
    };
  }

  updateStudent(studentId: number, data: { name?: string; age?: number }) {
    let student = this.students.find((student) => student.id === studentId);

    if (!student) {
      throw new NotFoundException("Student not found");
    }

    Object.assign(student, data);

    return {
      success: true,
      message: "Student updated",
      data: student,
    };
  }

  deleteStudent(studentId: number) {
    const student = this.students.find((student) => student.id === studentId);

    if (!student) {
      throw new NotFoundException("Student not found");
    }

    this.students = this.students.filter((student) => student.id !== studentId);

    return {
      success: true,
      message: "Studnet deleted",
    };
  }
}
