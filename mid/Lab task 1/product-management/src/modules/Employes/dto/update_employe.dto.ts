
import {
  IsNotEmpty,
  IsString,
  IsEmail,
  IsInt,
  Min,
} from 'class-validator';

export class UpdateEmployesDto {
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsEmail()
  @IsNotEmpty()
  email?: string;

  @IsString()
  @IsNotEmpty()
  phone?: string;

  @IsString()
  @IsNotEmpty()
  password?: string;

  @IsInt()
  @Min(0)
  age?: number;

  @IsInt()
  @Min(0)
  yearsOfWorking?: number;
}
