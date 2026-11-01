
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  Min,
} from "class-validator";

export class CreateUserDto {
  @IsNotEmpty()
  full_name: string = "";

  @IsNotEmpty()
  email: string = "";

  @IsNotEmpty()
  password: string = "";

  @IsInt()
  @Min(1)
  age: number = 0;

  @IsNotEmpty()
  phnNo: string = "";

  @IsNotEmpty()
  account_type: string = "";

  @IsOptional()
  address?: string = "";
}

export class UpdateUserDto {
  @IsOptional()
  @IsNotEmpty()
  full_name: string = "";

  @IsOptional()
  @IsNotEmpty()
  email: string = "";

  @IsOptional()
  @IsNotEmpty()
  password: string = "";

  @IsOptional()
  @IsInt()
  @Min(1)
  age?: number;

  @IsOptional()
  address?: string = "";
}
