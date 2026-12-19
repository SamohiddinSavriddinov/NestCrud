import {
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from "class-validator";

export class createStudentDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name!: string;

  @IsInt()
  @Min(1)
  @IsPositive()
  age!: number;
}
