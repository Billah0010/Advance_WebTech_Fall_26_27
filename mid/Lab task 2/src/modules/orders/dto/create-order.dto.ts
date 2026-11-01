
import {
  IsNotEmpty,
  IsString,
  IsInt,
  IsNumber,
  Min,
} from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customerName!: string;

  @IsString()
  @IsNotEmpty()
  customerPhone!: string;

  @IsString()
  @IsNotEmpty()
  deliveryAddress!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsNumber()
  @Min(0)
  totalPrice!: number;

  @IsString()
  @IsNotEmpty()
  status!: string;
}
