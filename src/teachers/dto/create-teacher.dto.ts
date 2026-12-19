import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  MinLength,
  IsPositive,
} from "class-validator";

export class createTeacherDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name!: string;

  @IsInt()
  @Min(1)
  @IsPositive()
  age!: number;
}
