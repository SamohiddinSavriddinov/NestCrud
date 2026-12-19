import { Module } from "@nestjs/common";
import { UserModule } from "./users/users.module.js";
import { TeacherModule } from "./teachers/teacher.module.js";
import { StudentModule } from "./students/student.module.js";

@Module({
  imports: [UserModule, TeacherModule, StudentModule],
})
export class AppModule {}
