import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsPositive,
  MinLength,
} from "class-validator";

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name!: string;

  @IsInt()
  @Min(1)
  @IsPositive()
  age!: number;
}
