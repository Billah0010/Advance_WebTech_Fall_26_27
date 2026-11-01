
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from "class-validator";

export class CreateTestDto {
  @IsString()
  @IsNotEmpty({ message: "Name is mandatory" })
  full_name!: string;

  @IsEmail({}, { message: "Please provide a valid email" })
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, {
    message: "Password must be at least 8 characters long",
  })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
    {
      message:
        "Password must contain uppercase, lowercase, number and special character",
    },
  )
  password!: string;
}

export class UpdateTestDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: "Name cannot be empty" })
  full_name?: string;

  @IsOptional()
  @IsEmail({}, { message: "Please provide a valid email" })
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(8)
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
    {
      message:
        "Password must contain uppercase, lowercase, number and special character",
    },
  )
  password?: string;
}
